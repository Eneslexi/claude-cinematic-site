import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MoveRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const titles = useMemo(
    () => ["etkileyici", "modern", "hızlı", "profesyonel", "senin"],
    []
  );

  useEffect(() => {
    const t = setTimeout(
      () => setIndex((i) => (i + 1) % titles.length),
      2000
    );
    return () => clearTimeout(t);
  }, [index, titles]);

  return (
    <div className="w-full">
      <div className="container mx-auto px-6">
        <div className="flex gap-8 py-24 lg:py-40 items-center justify-center flex-col">
          <Button variant="secondary" size="sm" className="gap-2">
            Claude Code + 21st.dev ile inşa edildi <MoveRight className="w-4 h-4" />
          </Button>

          <div className="flex gap-4 flex-col">
            <h1 className="text-5xl md:text-7xl max-w-3xl tracking-tighter text-center font-bold">
              <span className="text-foreground">Kod bilmeden</span>
              <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-1 h-[1.3em]">
                &nbsp;
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={index}
                    className="absolute font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -40 }}
                    transition={{ type: "spring", stiffness: 50 }}
                  >
                    {titles[index]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="text-foreground">web siteleri</span>
            </h1>

            <p className="text-lg md:text-xl leading-relaxed tracking-tight text-muted-foreground max-w-2xl text-center mx-auto">
              Profesyonel, animasyonlu ve tamamen senin. Tek bir komutla,
              tasarım becerisi gerektirmeden dakikalar içinde canlıya al.
            </p>
          </div>

          <div className="flex flex-row gap-3">
            <Button size="lg" variant="outline" className="gap-2">
              Demo iste <PhoneCall className="w-4 h-4" />
            </Button>
            <Button size="lg" className="gap-2">
              Hemen başla <MoveRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
