---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1616e19c72f968651d76768620f45fc64a14b3d6d4f4d2387aac02e71cf06bcd
title: Sharing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/sharing.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/sharing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12eab619b4ec5e668dd7a006cf142d7faee634838fae52434ff9e5d8c0936484
products:
  - Marketing Cloud Engagement
---
# Sharing

You can share assets with one or more business units that have Content Builder Sharing enabled.

Add sharing business units to the asset as an array, using the `sharingProperties` object. To share an asset, include the enterprise business unit's MID in the asset's `sharedWith` property.

## Sample Asset with Sharing Properties

```json
{
  "name": "NTO Welcome Series Email",
  "assetType": {
    "id": 207,
    "name": "templatebasedemail"
  },
  "sharingProperties": {
    "sharedWith": [333, 555],
    "sharingType": "view"
  }
}
```

## sharedWith

An individual asset is shared with the same sharing settings and permissions in all business units. `SharedWith` is a list of up to 100 business unit MIDs that an asset is shared with.

- In Enterprise 1.0 accounts, assets can only be shared down to child business units.

- In Enterprise 2.0 accounts, assets can be shared to any business unit.

- Sharing in agency accounts isn't supported.

- To share an asset with your entire enterprise, set `sharedWith` to 0.

  > Changes to the `sharedWith` property are asynchronous.

## sharingType

`SharingType` indicates the permission that you are granting to the list of MIDs in `sharedWith`. Asset sharing has three valid types.

- `view` - Recipients can view the shared asset and select it to be sent in a message, but they can’t edit or move the content.

- `edit` - Recipients can edit the shared asset, but they can’t move it. Any edit made in one business unit appears in the other business units that have access to the content. Edit is the only sharing type allowed for categories.

- `local` - This option is available for emails only. Recipients can create a local edit of the email, which appears only in their business unit as a separate asset with its own Customer Key and ID. This edit doesn't overwrite the shared email in other business units. When you create a local edit, the original shared email no longer appears in the recipient's business unit. However, if you delete the local edit, the original shared email appears again. If the business unit that shared the original email deletes or unshares the original, local edits are deleted.

## Related Items

- [Asset Model](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asset-model.md)
- [Asset Model Example](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asset_model_examples.md)
- [Create a Local Copy of a Shared Asset](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/create-local-copy-sharing.md)
- [Shared Categories](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/shared-categories.md)
- _Salesforce Help_: [Content Builder Sharing Content in Help](https://help.salesforce.com/articleView?id=mktg.mc_ceb_share_content.htm)
