import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-[#EAE5DC] text-[#252722] py-24">
      <Container className="text-center max-w-md">
        <span className="font-mono text-xs font-medium text-[#8E563B] block mb-3 tabular-nums">
          404 · Page not found
        </span>
        <h1 className="text-3xl sm:text-4xl font-medium mb-4 tracking-[-0.02em]">
          Page not found
        </h1>
        <p className="text-[#57554B] text-sm mb-8 leading-relaxed">
          The requested page does not exist. Return to the portfolio home page to review projects and credentials.
        </p>
        <Button as="a" href="/" variant="primary" size="md">
          Return home
        </Button>
      </Container>
    </section>
  );
}
