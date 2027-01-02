---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d6409c86f4613d3248186b833641fb47d79768656664973abebfc3163c24739
title: Service Catalog Request by ID (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/resources/connect-resources-service-catalog-request-by-id.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-service-catalog-request-by-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 098303fbb813016ec4d465738971955443af56a8092ef75cd6e0d1a774d38d1c
products:
  - Industry Solutions
---

# Service Catalog Request by ID (GET)

Retrieve a specific service catalog request by its identifier.

## Resource



```nolang
/connect/service-automation/service-request/service-catalog-request/{serviceRequestId}
```

The {serviceRequestId} parameter is the ID of the service request.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/service-automation/service-request/service-catalog-request/0kNxx0000007XYZ
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

63.0

## HTTP Methods

GET

## Request Parameters for GET

| Name               | Type   | Description                                            | Required or Optional | Available Version |
| ------------------ | ------ | ------------------------------------------------------ | -------------------- | ----------------- |
| `serviceRequestId` | String | Identifier of the service catalog request to retrieve. | Required             | 63.0              |

## Response Body for GET

[Service Request Details Response](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-service-request-get-output.md)
