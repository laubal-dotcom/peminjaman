import { loginAction } from "@/lib/actions";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await getSession();
  if (session) redirect("/dashboard");

  const { error } = await searchParams;

  return (
    <div className="login-wrap">
      <div className="login-brand d-none d-md-flex flex-column justify-content-center">
        <div className="login-brand-inner">
          <i className="bi bi-box-seam"></i>
          <h1>Sistem Peminjaman Alat</h1>
          <p className="login-tagline">Kelola peminjaman peralatan sekolah — rapi, tercatat, dan transparan.</p>
          <div className="login-rule"></div>
          <small>UKK RPL Paket 1 — KM25.4.1.1</small>
        </div>
      </div>

      <div className="login-form-side d-flex align-items-center justify-content-center">
        <div className="login-card">
          <div className="text-center mb-4 d-md-none">
            <i className="bi bi-box-seam login-icon-mobile"></i>
            <h4 className="login-title-mobile">Sistem Peminjaman Alat</h4>
          </div>

          {error && <div className="alert alert-danger py-2">{error}</div>}

          <form action={loginAction}>
            <div className="mb-3">
              <label className="form-label">Username</label>
              <div className="input-group">
                <span className="input-group-text"><i className="bi bi-person"></i></span>
                <input type="text" name="username" className="form-control" required placeholder="Masukkan username" autoComplete="username" />
              </div>
            </div>
            <div className="mb-4">
              <label className="form-label">Password</label>
              <div className="input-group">
                <span className="input-group-text"><i className="bi bi-lock"></i></span>
                <input type="password" name="password" className="form-control" required placeholder="Masukkan password" autoComplete="current-password" />
              </div>
            </div>
            <button type="submit" className="btn btn-primary w-100 py-2">
              <i className="bi bi-box-arrow-in-right"></i> Masuk
            </button>
          </form>

          <div className="login-demo">
            <div className="login-demo-title">Akun Demo</div>
            <div className="login-demo-row"><span>Admin</span><code>admin / admin123</code></div>
            <div className="login-demo-row"><span>Petugas</span><code>petugas / petugas123</code></div>
            <div className="login-demo-row"><span>Peminjam</span><code>siswa / siswa123</code></div>
          </div>
        </div>
      </div>
    </div>
  );
}
