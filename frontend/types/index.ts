export interface Component {
  id: string;
  type: 'text' | 'image' | 'button' | 'container' | 'hero' | 'card';
  props: Record<string, any>;
  styles: Record<string, any>;
  position: number;
}

export interface Page {
  id: string;
  name: string;
  slug: string;
  title: string;
  metaDesc?: string;
  components: Component[];
  websiteId: string;
}

export interface Website {
  id: string;
  name: string;
  slug: string;
  description?: string;
  favicon?: string;
  pages: Page[];
}

export interface DragItem {
  type: string;
  component?: Component;
  componentType?: string;
}