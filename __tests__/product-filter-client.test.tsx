import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { createFixtureFilter } from './__fixtures__/filter-button.factory';
import { render, screen, within } from '@testing-library/react';
import ProductFilterClient from '@/app/components/header-nav/filter-widget/product-filter-client';

describe('ProductFilterClient', () => {
  describe('when FilterButton is not toggled', () => {
    describe('FilterModule', () => {
      it('will not display', () => {
        const categoryName = 'Electronics';
        const categorySlug = 'electronics';
        const electronicsCategory = createFixtureFilter({
          category_name: categoryName,
          category_slug: categorySlug,
        });
        const categories = [electronicsCategory];

        render(<ProductFilterClient categories={categories} />);

        const filterModal = screen.queryByRole('form', {
          name: /filter options/i,
        });

        expect(filterModal).not.toBeInTheDocument();
      });
    });
  });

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

        await user.click(filterButton);

        const legend = screen.getByRole('group', { name: categoryName });
        const category = screen.getByRole('button', {
          name: categoryName,
        });

        expect(legend).toBeInTheDocument();
        expect(category).toBeInTheDocument();
      });

      it('will display subcategories', async () => {
        const user = userEvent.setup();
        const subCategoryName = 'Laptops';
        const subCategorySlug = 'laptop';
        const laptopSubCategory = createFixtureFilter({
          category_id: 2,
          category_name: subCategoryName,
          category_slug: subCategorySlug,
        });
        const categoryName = 'Electronics';
        const categorySlug = 'electronics';
        const electronicsCategory = createFixtureFilter({
          category_name: categoryName,
          category_slug: categorySlug,
          subcategories: [laptopSubCategory],
        });
        const categories = [electronicsCategory];

        render(<ProductFilterClient categories={categories} />);

        const filterButton = screen.getByRole('button', { name: /filter/i });

        await user.click(filterButton);

        const category = screen.getByRole('button', {
          name: categoryName,
        });

        await user.click(category);

        const subCategory = screen.getByRole('radio', {
          name: subCategoryName,
        });

        expect(category).toBeInTheDocument();
        expect(subCategory).toBeInTheDocument();
      });

      it('will close when toggling the close button', async () => {
        const user = userEvent.setup();
        const categoryName = 'Electronics';
        const categorySlug = 'electronics';
        const electronicsCategory = createFixtureFilter({
          category_name: categoryName,
          category_slug: categorySlug,
        });
        const categories = [electronicsCategory];

        render(<ProductFilterClient categories={categories} />);

        const filterButton = screen.getByRole('button', {
          name: /filter product/i,
        });

        await user.click(filterButton);

        const filterModal = screen.getByRole('dialog', {
          name: /filter options/i,
        });
        const closeButton = within(filterModal).getByRole('button', {
          name: /x/i,
        });

        await user.click(closeButton);

        const queryFilterModal = screen.queryByRole('dialog', {
          name: /filter options/i,
        });

        expect(queryFilterModal).not.toBeInTheDocument();
      });
    });
  });
});
