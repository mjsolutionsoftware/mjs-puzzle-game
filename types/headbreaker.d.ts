// Tujuan      : Type declaration untuk module headbreaker (tidak ada @types/headbreaker)
// Caller      : hooks/usePuzzle.ts
// Dependensi  : -
// Main Exports: declare module 'headbreaker'
// Side Effects: -

declare module "headbreaker" {
  type ValidationListener = () => void;
  type ConnectionListener = (piece: unknown, figure: unknown, target: unknown, targetFigure: unknown) => void;
  type TranslationListener = (piece: unknown, figure: unknown, dx: number, dy: number) => void;

  interface CanvasOptions {
    width: number;
    height: number;
    pieceSize?: number | { x: number; y: number };
    proximity?: number;
    borderFill?: number;
    strokeWidth?: number;
    strokeColor?: string;
    lineSoftness?: number;
    preventOffstageDrag?: boolean;
    image?: HTMLImageElement | null;
    fixed?: boolean;
    painter?: unknown;
    puzzleDiameter?: number | null;
    maxPiecesCount?: number | null;
    outline?: unknown;
  }

  interface AutogenerateOptions {
    horizontalPiecesCount?: number;
    verticalPiecesCount?: number;
    insertsGenerator?: unknown;
    metadata?: unknown[];
  }

  class Canvas {
    constructor(id: string, options: CanvasOptions);
    autogenerate(options?: AutogenerateOptions): void;
    /** farness: 0–1, how scattered pieces will be placed */
    shuffle(farness?: number): void;
    draw(): void;
    redraw(): void;
    clear(): void;
    solve(): void;
    adjustImagesToPuzzleWidth(): void;
    adjustImagesToPuzzleHeight(): void;
    autoconnect(): void;
    /** Fires callback when the puzzle is solved / in valid state */
    onValid(f: ValidationListener): void;
    onConnect(f: ConnectionListener): void;
    onDisconnect(f: ConnectionListener): void;
    onTranslate(f: TranslationListener): void;
    attachSolvedValidator(): void;
    attachRelativePositionValidator(): void;
    attachAbsolutePositionValidator(): void;
    resize(width: number, height: number): void;
    scale(factor: number): void;
    get valid(): boolean;
    get figuresCount(): number;
    puzzle: { translate(x: number, y: number): void };
  }

  namespace painters {
    class Konva {
      constructor();
    }
    class Dummy {
      constructor();
    }
  }

  namespace Outline {
    class Rounded {
      constructor(options?: {
        bezelize?: boolean;
        bezelDepth?: number;
        insertDepth?: number;
        borderLength?: number;
        referenceInsertAxis?: unknown;
      });
      isBezier(): boolean;
    }
    class Squared {
      isBezier(): boolean;
    }
  }
}
