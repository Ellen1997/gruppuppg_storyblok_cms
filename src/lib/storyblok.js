import { apiPlugin, storyblokInit } from '@storyblok/react/rsc';
import { getStoryblokApi as sbInit } from '@storyblok/react/rsc';

import Page from '@/components/sb/Page';
import Teaser from '@/components/sb/Teaser';
import Feature from '@/components/sb/Feature';
import Grid from '@/components/sb/Grid';
import DoesNotExist from '@/components/sb/DoesNotExist';
import Hero from '@/components/sb/Hero';
import SbLink from '@/components/sb/Link';
import Header from '@/components/sb/Header';
import Footer from '@/components/sb/Footer';
import Config from '@/components/sb/config';
import ImageBanner from '@/components/sb/ImageBanner';
import ProductsList from '@/components/sb/ProductsList';
import Product from '@/components/sb/Product';
import LatestProductsList from '@/components/sb/LatestProductsList';
import ImageWithText from '@/components/sb/ImageWithText';
import SearchBar from '@/components/sb/SearchBar';

export const components = {
    // Add your components here
    page: Page,
    feature: Feature,
    grid: Grid,
    teaser: Teaser,
    hero: Hero,
    doesNotExist: DoesNotExist, 
    link: SbLink,
    header: Header,
    footer: Footer,
    Config: Config,
    ImageBanner: ImageBanner,
    ProductList: ProductsList,
    Product: Product,
    LatestProductsList: LatestProductsList,
    ImageWithText: ImageWithText,
    SearchBar: SearchBar,

  };

  /**
   * Get the Storyblok API exports a StoryblokApi object to be used in the application
   * @returns {StoryblokApi}
   */
  export const getStoryblokApi = storyblokInit({
	accessToken: process.env.STORYBLOK_DELIVERY_API_ACCESS_TOKEN || process.env.NEXT_PUBLIC_STORYBLOK_DELIVERY_API_ACCESS_TOKEN,
	use: [apiPlugin],
	apiOptions: {
		region: 'eu',
	},
    components
});