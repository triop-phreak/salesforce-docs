---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3984949b973cf1d49e135beff2a190d457e59f1dde977e7f58fae5692f7f9434
title: Asset Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/asset_type.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asset_type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1ce59e761fbbd42cb0fb3bc5282f15351ec57fb85ecf47f02cde7edcb61b4a4
products:
  - Marketing Cloud Engagement
---
# Asset Type

Every asset has a type, such as email, template, block, cloud page, jpg image, or pdf document. The asset model parses, stores, and searches all assets in the same way, regardless of type, but the type is important to distinguish assets in queries and in the Content Builder UI.

Add an asset type to the asset as an object, using the `assetType` attribute. When creating an asset, only an assetType.id is required. If the assetType.name is omitted or doesn't match the ID, the API automatically sets the name.

Creating a webpage (AssetTypeID 205) doesn't create the asset in the CloudPages UI.

## Sample Empty Asset

```json
{
  "name": "NTO Welcome Series Email",
  "assetType": {
    "name": "templatebasedemail",
    "id": 207
  }
}
```

## Related Items

- [Asset Model](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asset-model.md)
- [Asset Model Example](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asset_model_examples.md)
- [List of Asset Types](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/base-asset-types.md)
