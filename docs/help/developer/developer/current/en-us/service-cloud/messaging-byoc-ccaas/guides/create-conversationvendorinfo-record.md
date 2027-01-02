---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc4b0a874600fe58084a92d0784e990c1aa60357e2618a53a329bb27006e8144
title: Create the Conversation Vendor Information Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-byoc-ccaas/guides/create-conversationvendorinfo-record.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/create-conversationvendorinfo-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff77a66a1ae7ce9fe9413afcabfa3af14f8230459de7fdfbdcf24a45265528ee
products:
  - Digital Engagement
---
# Create the Conversation Vendor Information Record

The Conversaton Vendor Definition (`ConversationVendorInfo`) record contains metadata about the Bring Your Own Channel for CCaaS messaging vendor.

Use your preferred method, such as Metadata API or Tooling API, and the sample payload to create the record. For example, if you use Metadata API to create the record, send the POST request to this endpoint.

`POST /services/data/v61.0/tooling/sobjects/ConversationVendorInfo/`

## Sample Payload

```json
{
  "Metadata": {
    "developerName": "partnerName",
    "masterLabel": "Partner Name",
    "vendorType": "BringYourOwnContactCenter",
    "connectorUrl": "{Vendor System Url}"
  },
  "FullName":"partnerName"
}
```

## See Also

- _Object Reference_: [ConversationVendorInfo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationvendorinfo.html)
- _Metadata API Developer Guide_: [ConversationVendorInfo](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-conversationvendorinfo.html)
- _Tooling API Developer Guide_: [ConversationVendorInfo](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-conversationvendorinfo.html)
