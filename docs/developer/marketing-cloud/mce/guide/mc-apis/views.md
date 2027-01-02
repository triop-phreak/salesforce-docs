---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 581cb11c6c8fc28c4ed645f91d823fcbbacff3b80731ce383d322568c4d438a5
title: Views
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/views.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/views.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49d7438aa9d215a7ef54511faf0e68827fc3b8e640d6af478a73bb0961dc4ebc
products:
  - Marketing Cloud Engagement
---
# Views

For multi-channel assets, use a channel view to hold the different content for the different channels. This allows the asset to parse and render its content differently based on the channel it’s used in. Use a generic `html` view as a fallback in case the channel view used to render the asset isn’t found in the views.

Add views to the asset as an object under the `views` attribute. Each key under views represents a channel view and contains an asset for this channel.

## Sample Asset with Views

```json
{
  "name": "NTO Welcome Series Email",
  "channels": {
    "email": true,
    "web": false
  },
  "views": {
    "html": {},
    "text": {},
    "subjectline": {},
    "preheader": {},
    "viewAsAWebPage": {),
    "subscriptioncenter": {},
    "forwardHTML": {},
    "forwardText": {}
  },
  "assetType": {
    "name": "templatebasedemail",
    "id": 207
   }
}
```

## Related Items

- [Asset Model](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asset-model.md)
- [Asset Model Example](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asset_model_examples.md)
