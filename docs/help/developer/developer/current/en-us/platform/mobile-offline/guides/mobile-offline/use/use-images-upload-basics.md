---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f80b97369b4b78fa7c15ba9507242f896a421135ae151aa224c1627f2dc4c6e
title: Image Upload Basics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/use/use-images-upload-basics.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-images-upload-basics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b234ef20126b396d8daff2eb68be2ac951c3ff5f3d776e0c3fc0936659418db
products:
  - Mobile App
---

# Image Upload Basics

Uploading an image from an LWC using features supported offline is a two-step process. First, use `createContentDocumentAndVersion` to upload the image file. This adapter creates `ContentDocument` and `ContentVersion` records for the file upload. After the `ContentDocument` and `ContentVersion` exist, use `createRecord` to create the `ContentDocumentLink` record that relates the image upload to the record you want to attach it to.
