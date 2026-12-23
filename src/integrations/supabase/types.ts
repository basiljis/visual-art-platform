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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      blog_posts: {
        Row: {
          content_html: string
          content_html_en: string
          cover: string | null
          created_at: string
          date: string
          excerpt: string
          excerpt_en: string
          id: string
          published: boolean
          slug: string
          sort: number
          title: string
          title_en: string
          topic_keys: string[]
          work_ids: string[]
        }
        ComputedFields: never
        Insert: {
          content_html?: string
          content_html_en?: string
          cover?: string | null
          created_at?: string
          date?: string
          excerpt?: string
          excerpt_en?: string
          id?: string
          published?: boolean
          slug: string
          sort?: number
          title?: string
          title_en?: string
          topic_keys?: string[]
          work_ids?: string[]
        }
        Update: {
          content_html?: string
          content_html_en?: string
          cover?: string | null
          created_at?: string
          date?: string
          excerpt?: string
          excerpt_en?: string
          id?: string
          published?: boolean
          slug?: string
          sort?: number
          title?: string
          title_en?: string
          topic_keys?: string[]
          work_ids?: string[]
        }
        Relationships: []
      }
      blog_subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      categories: {
        Row: {
          created_at: string
          curator_en: string
          curator_ru: string
          description_en: string
          description_hidden: boolean
          description_ru: string
          exhibited_en: string
          exhibited_ru: string
          id: string
          key: string
          name_en: string
          name_ru: string
          parent_key: string | null
          process_images: string[]
          sort: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          curator_en?: string
          curator_ru?: string
          description_en?: string
          description_hidden?: boolean
          description_ru?: string
          exhibited_en?: string
          exhibited_ru?: string
          id?: string
          key: string
          name_en?: string
          name_ru?: string
          parent_key?: string | null
          process_images?: string[]
          sort?: number
        }
        Update: {
          created_at?: string
          curator_en?: string
          curator_ru?: string
          description_en?: string
          description_hidden?: boolean
          description_ru?: string
          exhibited_en?: string
          exhibited_ru?: string
          id?: string
          key?: string
          name_en?: string
          name_ru?: string
          parent_key?: string | null
          process_images?: string[]
          sort?: number
        }
        Relationships: []
      }
      news: {
        Row: {
          address_en: string
          address_ru: string
          body_en: string
          body_ru: string
          created_at: string
          event_date: string
          event_date_en: string
          id: string
          image: string | null
          link: string | null
          published: boolean
          sort: number
          title_en: string
          title_ru: string
          type: string
        }
        ComputedFields: never
        Insert: {
          address_en?: string
          address_ru?: string
          body_en?: string
          body_ru?: string
          created_at?: string
          event_date?: string
          event_date_en?: string
          id?: string
          image?: string | null
          link?: string | null
          published?: boolean
          sort?: number
          title_en?: string
          title_ru?: string
          type?: string
        }
        Update: {
          address_en?: string
          address_ru?: string
          body_en?: string
          body_ru?: string
          created_at?: string
          event_date?: string
          event_date_en?: string
          id?: string
          image?: string | null
          link?: string | null
          published?: boolean
          sort?: number
          title_en?: string
          title_ru?: string
          type?: string
        }
        Relationships: []
      }
      purchase_enquiries: {
        Row: {
          artwork: string | null
          created_at: string
          email: string
          id: string
          message: string
          name: string
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          artwork?: string | null
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          phone?: string | null
        }
        Update: {
          artwork?: string | null
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          phone?: string | null
        }
        Relationships: []
      }
      site_content: {
        Row: {
          data: NonNullable<Json>
          key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          data: NonNullable<Json>
          key: string
          updated_at?: string
        }
        Update: {
          data?: NonNullable<Json>
          key?: string
          updated_at?: string
        }
        Relationships: []
      }
      site_page_views: {
        Row: {
          id: string
          path: string
          session_id: string
          viewed_at: string
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          path: string
          session_id: string
          viewed_at?: string
          visitor_id?: string | null
        }
        Update: {
          id?: string
          path?: string
          session_id?: string
          viewed_at?: string
          visitor_id?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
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
      works: {
        Row: {
          category_key: string
          cover: boolean
          created_at: string
          hero: boolean
          hidden: boolean
          id: string
          image: string
          project_key: string | null
          size: string
          sort: number
          status: string
          technique: string
          technique_en: string
          title_en: string
          title_ru: string
          year: string
        }
        ComputedFields: never
        Insert: {
          category_key: string
          cover?: boolean
          created_at?: string
          hero?: boolean
          hidden?: boolean
          id?: string
          image: string
          project_key?: string | null
          size?: string
          sort?: number
          status?: string
          technique?: string
          technique_en?: string
          title_en?: string
          title_ru?: string
          year?: string
        }
        Update: {
          category_key?: string
          cover?: boolean
          created_at?: string
          hero?: boolean
          hidden?: boolean
          id?: string
          image?: string
          project_key?: string | null
          size?: string
          sort?: number
          status?: string
          technique?: string
          technique_en?: string
          title_en?: string
          title_ru?: string
          year?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_authorization_log: {
        Args: { _days?: number; _offset?: number }
        Returns: Json
      }
      admin_visit_statistics: { Args: { _days?: number }; Returns: Json }
      blog_view_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          slug: string
          views: number
        }[]
      }
      claim_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      record_page_view: {
        Args: { _path: string; _session_id: string; _visitor_id?: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin"],
    },
  },
} as const
