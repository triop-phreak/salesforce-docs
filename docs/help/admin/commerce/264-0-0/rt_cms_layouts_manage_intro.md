---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bfb4f57ea5ab2e409179f78c40b2e9b35588098652490e72eef2a0fe90f3528
title: Introduction to Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_manage_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_manage_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f02085af813cb68e26ed2688bc807420f11f278c5c2f5a1077636fecc4a0dbcc
description: Layouts in Point of Sale offer flexible and modular design options, enabling seamless customization for a variety of user needs. By leveraging Layouts, customers can easily adapt and enhance their digital experiences, ensuring a tailored and efficient solution.
products:
  - Commerce
release: "264"
---
# Introduction to Layouts

Layouts in Point of Sale offer flexible and modular design options, enabling seamless customization for a variety of user needs. By leveraging Layouts, customers can easily adapt and enhance their digital experiences, ensuring a tailored and efficient solution.

## What Are Layouts?

Let's start with a definition of what a Layout is:

A Layout tells the app how to display a particular screen

Depending on how many screens an app has, the app may require 20 or 30 different Layouts to build the entire user experience.

## Different Types of Layouts

There are many different types of Layouts that target different screens in the app. Here are some of the most important use cases for Layouts:

- Tabs - Each app typically has 4 - 5 different tabs. Each tab usually corresponds with a Layout that defines what the user sees and what happens when the user interacts with the different elements on the screen.
- PDP - The PDP, or Product Display Page, is controlled by either a PDP V1 Layout or a PDP V2 Layout.
- Search Screen (aka PLP) - The Search Screen, or PLP, is controlled by the Search (PLP) Layout.
- Hamburger Menu - If your app has a hamburger menu, then the links in the hamburger menu are defined in a Hamburger Menu Layout.
- Sign Up / Sign In Screens - These screens are controlled by Layouts that define what the different input fields are and what the button says and looks like.

You can see all of the different types of Layouts by expanding the Layout Pages section of the left hand navigation in the CMS.

## Layouts at a Glance

It is easy to get overwhelmed by the number of capabilities in the CMS. Try not to. If you have a solid understanding of a few key ideas, then you will have more success when you try to make changes to Layouts in the CMS. Make sure that you understand the following points:

- Layouts are tied to an App Config - Layouts are in some way tied back to an App Config (see [Segment App Configs](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_seg.htm&release=264.0.0&type=5 "POS offers deep customization through App Config Segmentation. This feature lets retailers tailor the POS experience based on device, personnel roles or associates, and store locations. This enhanced method simplifies configuration and provides granular control over the POS interface for different users and contexts.")). A Layout can be assigned to one of the tabs in the App Config or it can be assigned somewhere else in the App Config (e.g., PDP, PLP, Hamburger Menu, Sign Up / Sign In screens, and many others).
- Layout Editor Layouts vs Other Layouts - All Layouts fall into one of two camps: (1) Layouts that are created in the Layout Editor and (2) other Layouts. Layouts that are created with the Layout Editor consist of rows and cells that specify exactly what you should see and where.
- Always Verify Behavior in App - Each time you save a Layout in the CMS you will need to force close the app, reload the app, and navigate to the relevant screen to see changes. Always check the behavior in the app to verify that what you changed in the CMS did what you think it did.

#### See Also

- [_Salesforce Help:_ Point of Sale Digital Asset Specs](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_personalization_asset_specs.htm&release=264.0.0&type=5 "Use digital assets in layouts with the correct specifications for the POS app. Customize the app's flow by adding images, ensuring they meet the recommended specifications for optimal display. By adhering to these guidelines, you maintain the visual appeal and functionality of your POS app. Optimize your layouts with appropriately sized and formatted digital assets.")