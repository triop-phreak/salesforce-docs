---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb12f299d6f0b2a8fa17829ef7cc96933e12db63daaff075f4fd290241a71875
title: Avatar
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/avatar/aura-avatar.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-avatar.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 049d34c87308f1e0047d465f10f0a7b00cd64b7473ff04bc13fcb7ea83018129
products:
  - Salesforce Platform
---

# Avatar

**`lightning:avatar`**

A visual representation of an object.

For Aura components only. For LWC development, use [`lightning-avatar`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-avatar.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:avatar` component is an image that represents an object, such as an account or user. By default, the image renders in medium sizing with a rounded rectangle, which is also known as the `square` variant.

This component implements styling from [avatars](https://v1.lightningdesignsystem.com/components/avatar/) in the Lightning Design System.

Use the `class` attribute to apply additional styling.

Here is an example.

```html
<aura:component>
  <lightning:avatar src="/images/codey.jpg" alternativeText="Codey Bear" />
</aura:component>
```

To use an image in your org, upload it as a static resource in the Static Resources setup page. Use the `{!$Resource.logo}` syntax in your `src` attribute, where `logo` is the name you provided in the `Name` field on the setup page.

## Handling Invalid Image Paths

The `src` attribute resolves the relative path to an image, but sometimes the image path doesn't resolve correctly because the user is offline or the image has been deleted. To handle an invalid image path, you can provide fallback initials using the `initials` attribute. This example displays the initials "Sa" if the image path is invalid.

```html
<lightning:avatar
  src="/bad/image/url.jpg"
  initials="Sa"
  fallbackIconName="standard:account"
  alternativeText="Salesforce"
/>
```

In the previous example, the fallback icon "standard:account" is displayed if initials are not provided.

When applying Lightning Design System classes or icons, check that they are available in the Lightning Design System release tied to your org. The latest Lightning Design System resources become available only when the new release is available in your org.

## Accessibility

Use the `alternativeText` attribute to describe the avatar, such as a user's initials or name. This description provides the value for the `alt` attribute in the `img` HTML tag.



**Specifications**



