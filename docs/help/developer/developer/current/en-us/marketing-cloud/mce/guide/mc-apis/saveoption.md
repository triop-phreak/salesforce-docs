---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9538e13df25329865f07d1c31aa7fbacb5f3d7aee7fbf2af89ceea31a2823a0a
title: SaveOption
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/saveoption.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/saveoption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66a7c891b15167949db8c6923fda08b417b14239df32d22edd66b76ab6c59277
products:
  - Marketing Cloud Engagement
---
# SaveOption

The SaveOption object specifies how information is overwritten. This object supports upsert control on subobject Creates and Updates.

## Properties

| Name           | Data Type                   | Description                                           |
| -------------- | --------------------------- | ----------------------------------------------------- |
| `PropertyName` | String                      | String object to which the SaveOption object applies. |
| `SaveAction`   | [SaveAction](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/saveaction.md) | Behavior specified for SaveAction object.             |
