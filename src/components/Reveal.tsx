type Props = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "header" | "article" | "p";
};

/**
 * Bloc qui apparaît en douceur à l'entrée dans l'écran.
 * Rendu côté serveur et visible par défaut : l'animation n'est activée
 * que lorsque <RevealObserver /> s'exécute (amélioration progressive).
 */
export function Reveal({ children, delay = 0, className, as: Tag = "div" }: Props) {
  return (
    <Tag
      className={className ? `reveal ${className}` : "reveal"}
      style={delay ? ({ "--d": `${delay}s` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
