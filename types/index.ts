export interface Project {
    id: string;
    title: string;
    description: string;
    tags: string[];
    image: string;
    github?: string;
    demo?: string;
    featured?: boolean;
}

export interface Service {
    id: string;
    title: string;
    description: string;
    icon: string;
}

export interface TechItem {
    name: string;
    logo: string;
    category: string;
}
