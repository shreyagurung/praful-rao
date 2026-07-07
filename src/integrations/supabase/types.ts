export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      categories: {
        Row: {
          created_at: string
          description: string | null
          id: string
          kind: string | null
          name: string
          position: number
          slug: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          kind?: string | null
          name: string
          position?: number
          slug: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          kind?: string | null
          name?: string
          position?: number
          slug?: string
        }
        Relationships: []
      }
      collection_photographs: {
        Row: {
          collection_id: string
          photograph_id: string
          position: number
        }
        Insert: {
          collection_id: string
          photograph_id: string
          position?: number
        }
        Update: {
          collection_id?: string
          photograph_id?: string
          position?: number
        }
        Relationships: [
          {
            foreignKeyName: "collection_photographs_collection_id_fkey"
            columns: ["collection_id"]
            isOneToOne: false
            referencedRelation: "collections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "collection_photographs_photograph_id_fkey"
            columns: ["photograph_id"]
            isOneToOne: false
            referencedRelation: "photographs"
            referencedColumns: ["id"]
          },
        ]
      }
      collections: {
        Row: {
          cover_image_url: string | null
          created_at: string
          description: string | null
          featured: boolean
          id: string
          published: boolean
          slug: string
          subtitle: string | null
          title: string
          updated_at: string
        }
        Insert: {
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          featured?: boolean
          id?: string
          published?: boolean
          slug: string
          subtitle?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          featured?: boolean
          id?: string
          published?: boolean
          slug?: string
          subtitle?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      essays: {
        Row: {
          body: string
          category_id: string | null
          cover_image_url: string | null
          created_at: string
          excerpt: string | null
          featured: boolean
          id: string
          published: boolean
          published_at: string | null
          reading_time_min: number | null
          slug: string
          subtitle: string | null
          tags: string[]
          title: string
          updated_at: string
          year: number | null
        }
        Insert: {
          body?: string
          category_id?: string | null
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string | null
          featured?: boolean
          id?: string
          published?: boolean
          published_at?: string | null
          reading_time_min?: number | null
          slug: string
          subtitle?: string | null
          tags?: string[]
          title: string
          updated_at?: string
          year?: number | null
        }
        Update: {
          body?: string
          category_id?: string | null
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string | null
          featured?: boolean
          id?: string
          published?: boolean
          published_at?: string | null
          reading_time_min?: number | null
          slug?: string
          subtitle?: string | null
          tags?: string[]
          title?: string
          updated_at?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "essays_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      photo_essay_plates: {
        Row: {
          caption: string | null
          created_at: string
          id: string
          image_url: string
          photo_essay_id: string
          position: number
        }
        Insert: {
          caption?: string | null
          created_at?: string
          id?: string
          image_url: string
          photo_essay_id: string
          position?: number
        }
        Update: {
          caption?: string | null
          created_at?: string
          id?: string
          image_url?: string
          photo_essay_id?: string
          position?: number
        }
        Relationships: [
          {
            foreignKeyName: "photo_essay_plates_photo_essay_id_fkey"
            columns: ["photo_essay_id"]
            isOneToOne: false
            referencedRelation: "photo_essays"
            referencedColumns: ["id"]
          },
        ]
      }
      photo_essays: {
        Row: {
          body: string | null
          category_id: string | null
          cover_image_url: string | null
          created_at: string
          featured: boolean
          id: string
          intro: string | null
          location: string | null
          published: boolean
          slug: string
          subtitle: string | null
          tags: string[]
          title: string
          updated_at: string
          year: number | null
        }
        Insert: {
          body?: string | null
          category_id?: string | null
          cover_image_url?: string | null
          created_at?: string
          featured?: boolean
          id?: string
          intro?: string | null
          location?: string | null
          published?: boolean
          slug: string
          subtitle?: string | null
          tags?: string[]
          title: string
          updated_at?: string
          year?: number | null
        }
        Update: {
          body?: string | null
          category_id?: string | null
          cover_image_url?: string | null
          created_at?: string
          featured?: boolean
          id?: string
          intro?: string | null
          location?: string | null
          published?: boolean
          slug?: string
          subtitle?: string | null
          tags?: string[]
          title?: string
          updated_at?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "photo_essays_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      photographs: {
        Row: {
          caption: string | null
          category_id: string | null
          created_at: string
          date_taken: string | null
          description: string | null
          featured: boolean
          id: string
          image_url: string
          location: string | null
          medium: string | null
          position: number
          published: boolean
          tags: string[]
          title: string
          updated_at: string
          year: number | null
        }
        Insert: {
          caption?: string | null
          category_id?: string | null
          created_at?: string
          date_taken?: string | null
          description?: string | null
          featured?: boolean
          id?: string
          image_url: string
          location?: string | null
          medium?: string | null
          position?: number
          published?: boolean
          tags?: string[]
          title: string
          updated_at?: string
          year?: number | null
        }
        Update: {
          caption?: string | null
          category_id?: string | null
          created_at?: string
          date_taken?: string | null
          description?: string | null
          featured?: boolean
          id?: string
          image_url?: string
          location?: string | null
          medium?: string | null
          position?: number
          published?: boolean
          tags?: string[]
          title?: string
          updated_at?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "photographs_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
        }
        Insert: {
          created_at?: string
          display_name?: string | null
          id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
        }
        Relationships: []
      }
      projects: {
        Row: {
          body: string | null
          cover_image_url: string | null
          created_at: string
          description: string | null
          featured: boolean
          id: string
          published: boolean
          slug: string
          status: string | null
          subtitle: string | null
          tags: string[]
          title: string
          updated_at: string
          year_end: number | null
          year_start: number | null
        }
        Insert: {
          body?: string | null
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          featured?: boolean
          id?: string
          published?: boolean
          slug: string
          status?: string | null
          subtitle?: string | null
          tags?: string[]
          title: string
          updated_at?: string
          year_end?: number | null
          year_start?: number | null
        }
        Update: {
          body?: string | null
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          featured?: boolean
          id?: string
          published?: boolean
          slug?: string
          status?: string | null
          subtitle?: string | null
          tags?: string[]
          title?: string
          updated_at?: string
          year_end?: number | null
          year_start?: number | null
        }
        Relationships: []
      }
      site_pages: {
        Row: {
          body: string
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          body?: string
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      tags: {
        Row: {
          created_at: string
          id: string
          name: string
          slug: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          slug: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          slug?: string
        }
        Relationships: []
      }
      timeline_entries: {
        Row: {
          body: string | null
          created_at: string
          day: number | null
          id: string
          image_url: string | null
          kind: string | null
          link_url: string | null
          month: number | null
          published: boolean
          title: string
          updated_at: string
          year: number
        }
        Insert: {
          body?: string | null
          created_at?: string
          day?: number | null
          id?: string
          image_url?: string | null
          kind?: string | null
          link_url?: string | null
          month?: number | null
          published?: boolean
          title: string
          updated_at?: string
          year: number
        }
        Update: {
          body?: string | null
          created_at?: string
          day?: number | null
          id?: string
          image_url?: string | null
          kind?: string | null
          link_url?: string | null
          month?: number | null
          published?: boolean
          title?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "editor"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "editor"],
    },
  },
} as const
