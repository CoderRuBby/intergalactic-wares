import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { createFixtureFilter } from './__fixtures__/filter-button.factory';
import { render, screen } from '@testing-library/react';
import ProductFilterClient from '@/app/components/header-nav/filter-widget/product-filter-client';

describe('ProductFilterClient', () => {
  describe('when FilterButton is clicked', () => {
    describe('FilterModule', () => {
      it('will display categories', async () => {
        const user = userEvent.setup();
        const categoryName = 'Electronics';
        const categorySlug = 'electronics';
        const electronicsCategory = createFixtureFilter({
          category_name: categoryName,
          category_slug: categorySlug,
        });
        const categories = [electronicsCategory];

        render(<ProductFilterClient categories={categories} />);

        const filterButton = screen.getByRole('button', { name: /filter/i });
        const categoryQuery = screen.queryByRole('checkbox', {
          name: categoryName,
        });

        expect(categoryQuery).not.toBeInTheDocument();

        await user.click(filterButton);

        const categoryRole = screen.getByRole('checkbox', {
          name: categoryName,
        });

        expect(categoryRole).toBeInTheDocument();
      });

      it.skip('will display subcategories', async () => {
        const user = userEvent.setup();
        const categoryName = 'Electronics';
        const categorySlug = 'electronics';
        const electronicsCategory = createFixtureFilter({
          category_name: categoryName,
          category_slug: categorySlug,
        });
        const subCategoryName = 'Laptops';
        const subCategorySlug = 'laptop';
        const laptopSubCategory = createFixtureFilter({
          category_id: 2,
          category_name: subCategoryName,
          category_slug: subCategorySlug,
        });
        const categories = [electronicsCategory, laptopSubCategory];

        render(<ProductFilterClient categories={categories} />);

        const filterButton = screen.getByRole('button', { name: /filter/i });
        const category = screen.queryByRole('checkbox', { name: categoryName });
        const subCategory = screen.queryByRole('checkbox', {
          name: subCategoryName,
        });

        expect(category).not.toBeInTheDocument();
        expect(subCategory).not.toBeInTheDocument();

        await user.click(filterButton);

        expect(category).toBeInTheDocument();
        expect(subCategory).toBeInTheDocument();
      });
    });
  });
});
