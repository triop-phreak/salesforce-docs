---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aee676fb5c75f80ed1ac24639a5c5b2a4cef6f0a5b535784f2b0f5af5ff8f030
title: Categories (Folders)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/categories.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/categories.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3d69c7efe7667208f12874bee3cb5bd247a806c64b6c25bd2d78dcba64ee338
products:
  - Marketing Cloud Engagement
---
# Categories (Folders)

You can create assets in any folder known by your users, or move an existing asset into a folder. The asset stores the folder information in an attribute called category.

To create or move an asset into a folder, add a category to the asset as an object, using the `category` attribute. Add the ID of the category.

## Sample Asset with Category

```json
{
  "name": "NTO Welcome Series Email",
  "assetType": {
    "id": 207,
    "name": "templatebasedemail"
  },
  "category": { "id": 1234567 }
}
```

## Related Items

- [Asset Model](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asset-model.md)
- [Asset Model Example](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asset_model_examples.md)
