import Btn from "@/components/site/paper-ui";
import PaperFrame from "@/components/site/paper-frame";
import Doodle from "@/components/site/paper-doodles";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[70vh] items-center justify-center py-20">
      <div className="relative isolate w-full max-w-lg px-8 py-14 text-center">
        <PaperFrame variant={2} fill="var(--paper)" />
        <span aria-hidden="true" className="tape tape-l" />

        <div className="relative">
          <Doodle
            name="circle"
            className="mx-auto mb-6 h-20 w-20 text-clay"
            strokeWidth={4}
          />
          <p className="eyebrow mb-3">404</p>
          <h1 className="text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.15]">
            Halaman ini tidak ada.
          </h1>
          <p className="mx-auto mt-4 max-w-sm font-sans text-sm leading-relaxed text-ink2">
            Sepertinya halaman yang kamu cari sudah dipindahkan atau salah
            ketik. Kembali ke beranda saja.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Btn href="/" variant="primary">
              Kembali ke beranda →
            </Btn>
            <Btn href="/contact" variant="ghost">
              Hubungi saya
            </Btn>
          </div>
        </div>
      </div>
    </div>
  );
}
