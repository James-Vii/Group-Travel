export default function Wrapper({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`w-full mx-auto max-w-[1440px] 
                  px-[20px] sm:px-[30px] md:px-[40px] lg:px-[60px] xl:px-[80px]
                  ${className}`}
    >
      {/* px-[80px] 
                  lg:px-[60px] md:px-[40px] sm:px-[20px] */}
      {children}
    </section>
  );
}
