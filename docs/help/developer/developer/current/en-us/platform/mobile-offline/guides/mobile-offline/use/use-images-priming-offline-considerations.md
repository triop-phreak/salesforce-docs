---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 658da77a717d1d64fd59768beef84c7e20231513b2b6ee310c5a79dd68c3d2ee
title: Image Priming and Offline Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/use/use-images-priming-offline-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-images-priming-offline-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b690c21be454188f3b7a296274ff11cc6e1c423506f8a26e66acdb34931d3f13
products:
  - Mobile App
---

# Image Priming and Offline Considerations

LWC Offline isn’t magic. If an image hasn’t been primed before you go offline, it can’t be displayed while offline. LWC Offline primes image assets that are referenced in component template files, in the `src` attribute of a standard HTML `img` tag.

**note:** Only the `img` tag is supported at this time. Images referenced in other ways or tags aren’t primed and won’t display sometimes, even when online.

Primed images are stored locally on the mobile device, in a binary durable store (cache). Images stored in individual files are primed and cached individually. Images stored in archive asset files are accessible, but be aware that the entire archive is primed and cached. Updates to images in archive files require reloading the entire archive. Archive static resources aren’t supported at this time.

In Summer ’23, primed images aren’t automatically purged from the offline cache when they get stale. Be mindful of the size of your images or archive asset files, and the space they take up locally on devices. LWC Offline-enabled apps can provide other methods of purging stale images. Check the documentation for your target mobile app.

The binary contents of an item referenced in an `img` tag isn’t validated. It’s up to you to ensure that referenced files are valid images. Support for specific image formats is dependent on the capabilities of the web view, which is provided by the operating system. Providing an unsupported or non-image file to an `img` tag is an HTML error and can cause unpredictable behavior. As the joke goes, don’t do that. Safe formats are the usual web image formats: GIF, JPEG, PNG, and so on. When in doubt, test specific image formats on your specific supported mobile devices and operating system versions.
