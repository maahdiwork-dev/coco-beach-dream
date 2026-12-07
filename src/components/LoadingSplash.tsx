// Shown while the live content (texts, prices, photos) loads from the database,
// so visitors never see the built-in placeholder text before the real one.
// The logo fades in after a short delay: on a fast load the splash is just a blank
// cream frame for a blink instead of a flicker.
const LoadingSplash = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-background">
    <div className="flex flex-col items-center gap-4 opacity-0 animate-[splash-in_0.4s_ease-out_0.25s_forwards]">
      <img
        src="/favicon-512.png"
        alt=""
        width={88}
        height={88}
        className="h-20 w-20 animate-pulse"
      />
      <p className="font-heading text-2xl font-bold tracking-tight text-foreground">
        VIP Coco Beach
      </p>
    </div>
    <style>{`@keyframes splash-in { to { opacity: 1; } }`}</style>
  </div>
);

export default LoadingSplash;
