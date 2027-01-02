---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1109002b14683944285c2b8d89606e39cbf1406363eb56ff176e7f2b178df12c
title: Service Request Details Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/responses/connect-responses-service-request-get-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-service-request-get-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6ebdc25bd8d7cd9ca24fd85680afabf7502a8adfd38719f2f4b692795ada7ef
products:
  - Industry Solutions
---

# Service Request Details Response

Service request details, including anchor, custom, and product attribute maps.

## JSON Example



```nolang
{
  "anchor": {
    "id": "001xx00000345AA",
    "name": "Acme Corp"
  },
  "customAttributes": {
    "priority": "High",
    "region": "NA"
  },
  "productAttributes": {
    "color": "Blue",
    "size": "Large"
  }
}
```

## Properties

| Property Name       | Type | Description                                                        | Filter Group and Version | Available Version |
| ------------------- | ---- | ------------------------------------------------------------------ | ------------------------ | ----------------- |
| `anchor`            | Map  | Anchor object key-value pairs associated with the service request. | Small, 64.0              | 64.0              |
| `customAttributes`  | Map  | Custom attribute key-value pairs stored for the service request.   | Small, 64.0              | 64.0              |
| `productAttributes` | Map  | Product attribute key-value pairs associated with the request.     | Small, 64.0              | 64.0              |
