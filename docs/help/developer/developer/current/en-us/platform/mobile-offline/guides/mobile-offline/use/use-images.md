---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1f72f805dc02c49b2d1ad6d4f6b992b529f48d6b95e93bd5edac4f717010218
title: Use Images in an LWC Offline-Enabled Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/use/use-images.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-images.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fe89d05a3ade364f50adf9bf273c0c0a03bf3c9177ddfe190f8511288bac7a8
products:
  - Mobile App
---

# Use Images in an LWC Offline-Enabled Component

Lightning Web Components supports multiple ways of referencing graphics assets in a component. Not all of these methods work when the component runs offline. LWC Offline supports several methods of referencing images in your offline-ready Lightning web components.

The standard methods for referencing images (and other binary assets) in an LWC are:

- Images uploaded as Files, using the `VersionDataUrl` field of the latest `ContentVersion` related to a particular `ContentDocument` record.
- Content Assets, using the `@salesforce/contentAssetUrl` module.
- Static Resources, using the `@salesforce/resourceUrl` module.

For LWCs with images intended to be used offline, we recommend the first two options. Static resources support offline images, but with limitations.

**note:** Support for offline images requires that both your Salesforce org and your mobile app are updated to the Summer ’23 release (API 58.0) or later.

- **[Use Images Uploaded as Files (ContentDocument) in an LWC](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-images-from-contentdocument.md)**


    Files are a general mechanism to upload and make binary files, such as images, available in your Salesforce org. Files can be associated with a specific record, which makes them ideal for product photos, images captured during a service call or other transaction, and otherwise adding images to business activities that you track in Salesforce.

- **[Use Images Uploaded as Asset Files](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-images-from-contentasset.md)**


    Asset files are the modern alternative to static resources. Asset files are ideal for images that are used throughout your components and apps—for example, user interface elements like icons—or otherwise aren’t related to a specific record.

- **[Use Images Uploaded as Static Resources](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-images-from-static-resource.md)**


    Static resources are a method for packaging one or more images, stylesheets, or JavaScript files for use within Lightning web components, and other Salesforce customization features.

- **[Image Priming and Offline Considerations](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-images-priming-offline-considerations.md)**


    LWC Offline isn’t magic. If an image hasn’t been primed before you go offline, it can’t be displayed while offline. LWC Offline primes image assets that are referenced in component template files, in the `src` attribute of a standard HTML `img` tag.
