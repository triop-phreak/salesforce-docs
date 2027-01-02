---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32032cf3875707559f8999526ed9e343fbcc2b8f1ce5fbcf97fc9e3e5bdc5bb9
title: Carousel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/carousel/aura-carousel.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-carousel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 778be5287abfb51e42bfd3fb5cc51983426499f0c1634e88e54f15d900816bd9
products:
  - Salesforce Platform
---

# Carousel

**`lightning:carousel`**

A collection of images that are displayed one at a time.

For Aura components only. For LWC development, use [`lightning-carousel`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-carousel.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Example**





**Develop**


A `lightning:carousel` component displays a series of images in a single container, with image indicators and a control button below the image panel. Only images passed in `lightning:carouselImage` components are supported.

Use [`lightning:carouselImage`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-carousel-image.html) components nested in `lightning:carousel` to specify up to six images. For each image, optionally provide header and descriptive text that the carousel displays below the image. You can also hyperlink the images.

If you specify more than six images, the carousel displays the first six and ignores the rest.

The images are displayed in the order you list them in the `lightning:carousel` component.

The carousel displays one image at a time, and you can select particular images by clicking the indicators. The carousel can display up to six indicators only. On mobile devices, you can also swipe an image to scroll to the next image.

By default, the carousel auto scrolls and loops through the images repeatedly. Each image displays for 5 seconds before the carousel scrolls to the next image. The control button enables you to pause and restart the automatic scrolling.

## Changing Carousel Behavior

Disable auto scrolling and remove the control button by including the `disableAutoScroll="true"` attribute in the `lightning:carousel` tag. The user must then use the indicator buttons to display each image in the carousel.

Disable continuous looping by setting the `disableAutoRefresh="true"` attribute. The images scroll one time through and stop at the last image if you set `disableAutoRefresh="true"` but not `disableAutoScroll="true"`.

Change the number of seconds each image displays using the `scrollDuration` attribute.

## Styling

This component implements styling from [carousel](https://v1.lightningdesignsystem.com/components/carousel) in the Lightning Design System.

To implement additional styling for the `lightning:carousel` component, use the Lightning Design System [utility classes.](https://v1.lightningdesignsystem.com/utilities/alignment/)

## Example

This example creates a basic carousel with three images and disables automatic scrolling.

```html
<aura:component>
  <lightning:carousel disableAutoScroll="true">
    <lightning:carouselImage
      src="path/to/carousel-01.jpg"
      header="First card"
      description="First card description"
      alternativeText="This is a card"
      href="https://www.example.com"
    >
    </lightning:carouselImage>
    <lightning:carouselImage
      src="path/to/carousel-02.jpg"
      header="Second card"
      description="Second card description"
      alternativeText="This is a card"
      href="https://www.example.com"
    >
    </lightning:carouselImage>
    <lightning:carouselImage
      src="path/to/carousel-03.jpg"
      header="Third card"
      description="Third card description"
      alternativeText="This is a card"
      href="https://www.example.com"
    >
    </lightning:carouselImage>
  </lightning:carousel>
</aura:component>
```

## Accessibility

Use the Tab key to move focus to the carousel, then tab again to focus on the indicator buttons. Use Right and Left arrow keys to scroll to the next or previous image.



**Specifications**



