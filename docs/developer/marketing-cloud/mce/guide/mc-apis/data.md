---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30335a8446f5d82d40e87996e040d79604422c77434c78fcb64b1dbf17cdc69e
title: Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/data.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73c20d05f867e1b47d7f05b70b379e689366578adc948a4f8fb9382ecc1a5dae
products:
  - Marketing Cloud Engagement
---
# Data

Data lets you store additional information for a channel in the asset, to be used by the channel's parser, or some UI that manipulates the asset for the channel. If using data, store properly namespaced custom fields under the channel name. If data is returned, be sure to pass it through the API.

Add data to the asset as an object, under the `data` attribute. Store channel-specific attributes under their channel name inside of `data`. For example, the `email` channel needs additional information.

## Sample Asset with Data

```json
{
  "name": "NTO Welcome Series Email",
  "channels": {
    "email": true,
    "web": false
  },
  "assetType": {
    "name": "templatebasedemail",
    "id": 207
  },
  "data": {
    "email": {
      "attributes": [
        {
          "DisplayName": "sample_attribute",
          "Name": "__AdditionalEmailAttribute1",
          "Value": "your_tracking",
          "Order": 1,
          "Channel": "email",
          "AttributeType": "AdditionalEmailAttribute"
        },
        {
          "DisplayName": "utm_medium",
          "Name": "__AdditionalEmailAttribute2",
          "Value": "salesforce",
          "Order": 2,
          "Channel": "email",
          "AttributeType": "AdditionalEmailAttribute"
        }
      ]
    }
  }
}
```

## Related Items

- [Asset Model](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asset-model.md)
- [Asset Model Example](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asset_model_examples.md)
