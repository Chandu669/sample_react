declare module "react-reveal/Zoom" {
    const Zoom: React.FC<{ children?: React.ReactNode }>;
    export default Zoom;
  }

  declare module "react-reveal/Fade" {
    import { FC, ReactNode } from "react";
  
    interface FadeProps {
      children?: ReactNode;
      bottom?: boolean;
      top?: boolean;
      left?: boolean;
      right?: boolean;
      duration?: number;
      delay?: number;
    }
  
    const Fade: FC<FadeProps>;
    export default Fade;
  }