export interface ComponentData {
  id: string;
  type: 'text' | 'image' | 'button' | 'container' | 'hero' | 'card';
  props: Record<string, any>;
  styles: Record<string, any>;
  position: number;
}

export interface PageData {
  id: string;
  name: string;
  slug: string;
  title: string;
  metaDesc?: string;
  components: ComponentData[];
}

export interface WebsiteData {
  id: string;
  name: string;
  slug: string;
  description?: string;
  favicon?: string;
  pages: PageData[];
}