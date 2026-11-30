import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";

function StatCard({ value, label, icon, tone }: { value: React.ReactNode; label: string; icon: string; tone: string }) {
  return (
    <div className="col-6 col-md-3">
      <div className="card stat-card shadow-sm">
        <div className="card-body d-flex justify-content-between align-items-center">
          <div>
            <div className="stat-label">{label}</div>
            <div className="stat-value">{value}</div>
          </div>
          <span className={`stat-icon tone-${tone}`}>
            <i className={`bi ${icon}`}></i>
          </span>
        </div>
      </div>
    </div>
  );
}

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  let cards: React.ReactNode = null;

  if (session.role === "admin") {
    const [users, alat, pinjam, selesai, menunggu] = await Promise.all([
      prisma.user.count(),
      prisma.alat.count(),
      prisma.peminjaman.count(),
      prisma.peminjaman.count({ where: { status: "selesai" } }),
      prisma.peminjaman.count({ where: { status: "menunggu" } }),
    ]);
    cards = (
      <>
        <StatCard value={users} label="Total User" icon="bi-people" tone="slate" />
        <StatCard value={alat} label="Total Alat" icon="bi-tools" tone="green" />
        <StatCard value={menunggu} label="Menunggu ACC" icon="bi-hourglass-split" tone="brass" />
        <StatCard value={`${selesai}/${pinjam}`} label="Selesai / Total Pinjam" icon="bi-check2-all" tone="rust" />
      </>
    );
  } else if (session.role === "petugas") {
    const [menunggu, proses, dipinjam, pengembalian] = await Promise.all([
      prisma.peminjaman.count({ where: { status: "menunggu" } }),
      prisma.peminjaman.count({ where: { status: "proses_kembali" } }),
      prisma.peminjaman.count({ where: { status: "dipinjam" } }),
      prisma.pengembalian.count(),
    ]);
    cards = (
      <>
        <StatCard value={menunggu} label="Pengajuan Masuk" icon="bi-hourglass-split" tone="brass" />
        <StatCard value={proses} label="Proses Kembali" icon="bi-arrow-counterclockwise" tone="slate" />
        <StatCard value={dipinjam} label="Sedang Dipinjam" icon="bi-box-arrow-up-right" tone="green" />
        <StatCard value={pengembalian} label="Total Pengembalian" icon="bi-check2-all" tone="rust" />
      </>
    );
  } else {
    const uid = session.id;
    const [menunggu, aktif, selesai, alat] = await Promise.all([
      prisma.peminjaman.count({ where: { userId: uid, status: "menunggu" } }),
      prisma.peminjaman.count({ where: { userId: uid, status: { in: ["dipinjam", "proses_kembali"] } } }),
      prisma.peminjaman.count({ where: { userId: uid, status: "selesai" } }),
      prisma.alat.count({ where: { stok: { gt: 0 } } }),
    ]);
    cards = (
      <>
        <StatCard value={menunggu} label="Menunggu ACC" icon="bi-hourglass-split" tone="brass" />
        <StatCard value={aktif} label="Sedang Dipinjam" icon="bi-box-arrow-up-right" tone="slate" />
        <StatCard value={selesai} label="Selesai" icon="bi-check2-all" tone="green" />
        <StatCard value={alat} label="Alat Tersedia" icon="bi-tools" tone="rust" />
      </>
    );
  }

  return (
    <>
      <div className="row g-3 mb-4">{cards}</div>
      <div className="card shadow-sm">
        <div className="card-body">
          <h6 className="mb-0"><i className="bi bi-info-circle"></i> Selamat datang, {session.nama}!</h6>
          <p className="text-muted mb-0 mt-2">
            Anda login sebagai <strong className="text-capitalize">{session.role}</strong>.
            Gunakan menu di sidebar untuk mengakses fitur yang tersedia.
          </p>
        </div>
      </div>
    </>
  );
}
