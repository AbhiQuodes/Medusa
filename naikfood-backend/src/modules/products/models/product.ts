import { Entity, Column } from "typeorm"
import { Product as MedusaProduct } from "@medusajs/medusa"

@Entity()
export class Product extends MedusaProduct {
  @Column({ nullable: true })
  category: string

  @Column("simple-array", { nullable: true })
  region: string[]

  @Column({ nullable: true })
  weight: string

  @Column("decimal", { precision: 10, scale: 2, nullable: true })
  originalPrice: number

  @Column({ nullable: true })
  discountPercent: string

  @Column("decimal", { precision: 2, scale: 1, nullable: true })
  rating: number

  @Column({ type: "int", nullable: true })
  reviews: number

  @Column({ default: false })
  isBestSeller: boolean

  @Column({ default: false })
  isTrending: boolean

  @Column({ default: false })
  isTopSelling: boolean

  @Column("simple-array", { nullable: true })
  tags: string[]

  @Column({ nullable: true })
  image: string

  @Column({ default: true })
  inStock: boolean

  @Column({ nullable: true })
  chipColor: string

  @Column({ type: "date", nullable: true })
  registeredDate: Date
}
