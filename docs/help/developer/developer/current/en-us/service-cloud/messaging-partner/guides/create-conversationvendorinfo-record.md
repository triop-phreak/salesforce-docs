---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bb32e2d08a6e94738eaaf8064fbb728f6dd45bc215371e4449bdd802fd01fd5
title: Create the Conversation Vendor Information Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-partner/guides/create-conversationvendorinfo-record.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-partner/guide/create-conversationvendorinfo-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d071e57dd832612810168225bd88070e16570126bf1eaa909e4409ed4a1fc58
products:
  - Digital Engagement
---
# Create the Conversation Vendor Information Record

The Conversaton Vendor Definition (`ConversationVendorInfo`) record contains metadata about the Bring Your Own Channel messaging vendor.

Use your preferred method, such as Metadata API or Tooling API, and the sample payload to create the record. For example, if you use Metadata API to create the record, send the POST request to this endpoint.

`POST /services/data/v60.0/tooling/sobjects/ConversationVendorInfo/`

## Sample Payload

```json
{
  "Metadata": {
    "developerName": "partnerName",
    "masterLabel": "Partner Name",
    "vendorType": "BringYourOwnChannelPartner"
  },
  "FullName": "partnerName"
}
```

## See Also

- _Object Reference_: [ConversationVendorInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationvendorinfo.htm)
- _Metadata API Developer Guide_: [ConversationVendorInfo](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_conversationvendorinfo.htm)
- _Tooling API Developer Guide_: [ConversationVendorInfo](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_conversationvendorinfo.htm)
