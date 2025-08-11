import { MigrationInterface, QueryRunner } from "typeorm"

export class AddWaferFieldsToProduct1723289576123 implements MigrationInterface {
  name = "AddWaferFieldsToProduct1723289576123"

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "product" ADD "category" text`);
    await queryRunner.query(`ALTER TABLE "product" ADD "region" text array`);
    await queryRunner.query(`ALTER TABLE "product" ADD "weight" text`);
    await queryRunner.query(`ALTER TABLE "product" ADD "original_price" integer`);
    await queryRunner.query(`ALTER TABLE "product" ADD "discount_percent" text`);
    await queryRunner.query(`ALTER TABLE "product" ADD "rating" numeric`);
    await queryRunner.query(`ALTER TABLE "product" ADD "reviews" integer`);
    await queryRunner.query(`ALTER TABLE "product" ADD "is_best_seller" boolean`);
    await queryRunner.query(`ALTER TABLE "product" ADD "is_trending" boolean`);
    await queryRunner.query(`ALTER TABLE "product" ADD "is_top_selling" boolean`);
    await queryRunner.query(`ALTER TABLE "product" ADD "tags" text array`);
    await queryRunner.query(`ALTER TABLE "product" ADD "image" text`);
    await queryRunner.query(`ALTER TABLE "product" ADD "in_stock" boolean`);
    await queryRunner.query(`ALTER TABLE "product" ADD "chip_color" text`);
    await queryRunner.query(`ALTER TABLE "product" ADD "registered_date" timestamptz`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "registered_date"`);
    await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "chip_color"`);
    await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "in_stock"`);
    await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "image"`);
    await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "tags"`);
    await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "is_top_selling"`);
    await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "is_trending"`);
    await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "is_best_seller"`);
    await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "reviews"`);
    await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "rating"`);
    await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "discount_percent"`);
    await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "original_price"`);
    await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "weight"`);
    await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "region"`);
    await queryRunner.query(`ALTER TABLE "product" DROP COLUMN "category"`);
  }
}
