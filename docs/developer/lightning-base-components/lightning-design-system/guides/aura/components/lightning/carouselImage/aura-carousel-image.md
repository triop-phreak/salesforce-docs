---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8f65e3900fc58d5875dbd32314304931646a2ac350ab69d3a70aee1d3feefd9
title: Carousel Image
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/carouselImage/aura-carousel-image.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-carousel-image.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6c397c17d5273c6b2ebe46f60ea762483b1378d717191a9775f1c68e779f792
products:
  - Salesforce Platform
---
# Carousel Image

**`lightning:carouselImage`**

Specifies an image used in `lightning:carousel`, including description and title. This component requires API version 42.0 and later.

For Aura components only. For LWC development, use [`lightning-carousel-image`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-carousel-image.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


Use `lightning:carouselImage` components to specify images to display in the [`lightning:carousel`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-carousel.html) component. You can specify up to six images. The images are displayed in the order you list them in the `lightning:carousel` component.

For each image, use the `src` attribute to specify the path to the image. Optionally use `header` and `description` attributes to provide a header and descriptive text that the carousel displays below the image. You can also hyperlink the images with the `href` attribute.

Use the `alternativeText` attribute to provide assistive text for each image.

This component implements styling from [carousel](https://v1.lightningdesignsystem.com/components/carousel) in the Lightning Design System.

This example creates a basic carousel with three images.

```html
<aura:component>
  <lightning:carousel>
    <lightning:carouselImage
      src="path/to/carousel-01.jpg"
      header="First card"
      description="First card description"
      alternativeText="This is a card"
    >
    </lightning:carouselImage>
    <lightning:carouselImage
      src="path/to/carousel-02.jpg"
      header="Second card"
      description="Second card description"
      alternativeText="This is a card"
    >
    </lightning:carouselImage>
    <lightning:carouselImage
      src="path/to/carousel-03.jpg"
      header="Third card"
      description="Third card description"
      alternativeText="This is a card"
    >
    </lightning:carouselImage>
  </lightning:carousel>
</aura:component>
```

## Using Images in Your Org

To use images in your org, upload them as static resources in the Static Resources page in Setup. To reference a resource in `lightning:carouselImage`, use `{!$Resource.image}"` syntax in your `src` attribute, where `image` is the name you provided in the `Name` field on the setup page.

If the image path is invalid or the image does not load because the user is offline or another reason, the description and alternative text are shown in place of the image.

This example uses static resources uploaded as a single image, and images uploaded in a zip file.

```html
<aura:component>
  <lightning:carousel>
    <lightning:carouselImage
      src="{!$Resource.company_logo}"
      header="Company logo"
      description="Company logo uploaded as a static resource"
      alternativeText="Company logo"
    >
    </lightning:carouselImage>
    <lightning:carouselImage
      src="{!$Resource.company_products + '/product1.png'}"
      header="Fantastic product 1"
      description="Fantastic product image in a zip file"
      alternativeText="Fantastic product 1"
    >
    </lightning:carouselImage>
    <lightning:carouselImage
      src="{!$Resource.company_products + '/product2.png'}"
      header="Fantastic product 2"
      description="Fantastic product image in a zip file"
      alternativeText="Fantastic product 2"
    >
    </lightning:carouselImage>
  </lightning:carousel>
</aura:component>
```

## Accessibility

Use the `alternativeText` attribute to specify assistive text for each image.



**Specifications**



