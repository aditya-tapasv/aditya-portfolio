declare module "gsap-trial/SplitText" {
    export class SplitText {
        constructor(...args: any[]);
        chars: any;
        words: any;
        lines: any;
        revert(): void;
    }
}
declare module "gsap-trial/ScrollSmoother" {
    export class ScrollSmoother {
        constructor(...args: any[]);
        static create(vars: any): ScrollSmoother;
        static refresh(force?: boolean): void;
        scrollTop(value: number): void;
        paused(value: boolean): void;
        scrollTo(target: any, smooth?: boolean, position?: string): void;
    }
}
