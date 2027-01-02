---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f6bcfa468ac6e476c5ef4a0e5e644e9c35ce1f3629b60969d317d549d338234
title: TMF620 Product Catalog Management API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620_outbound/TMF620_outbound.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMF620_outbound.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f6fd61675191a1021992a6c9b555d1cfc54a89474dcf58eda8d9072c9e919b3
products:
  - Communications
---
# TMF620 Product Catalog Management API

Use the TMF620 Product Catalog Management API (outbound) to publish a product offer from Salesforce to a target system through MuleSoft.

- When a product offer is created or updated in EPC, using TMF620 Product Catalog Management API (outbound) catalog managers can publish the offer to external system(s).
- The external system(s) can be an order management system, or a billing management system, or any other charging system that needs the salesforce CRM product offers and product structures to function.
- The TMF620 Product Catalog Management outbound API initiates an asynchronous HTTP call to MuleSoft AnyPoint platform with request body as offer details in TMF format in addition to the target system details.
  The MuleSoft layer queues the request and invokes a synchronous call to target system(s) if the target system(s) are configured at the MuleSoft layer.
  Based on the response of the target system(s), MuleSoft layer updates salesforce CMR's `ProductPublishEvent__c` table with either `Success` or `Failed` status.
- Supported REST operations for TMF620 Product Catalog Management API (outbound)
  - POST Offer
  - PATCH Offer

**note:** - Currently, each product offering is published individually. Bulk provisioning is unavailable.
- TMF620 Product Catalog Management API (inbound) functioning is required.

To view the integration app details, prequisites, and post deployment tasks, see [MuleSoft Exchange](https://anypoint.mulesoft.com/exchange/org.mule.examples/tmf620-product-catalog-outbound-api/minor/1.0/pages/home/).

## Available In

This API is available in the managed package.

## Known Issues

Users will not be able to download the application JAR file in the MuleSoft runtime, as the .jar extension is not included in the link that is getting generated in the Mulesoft Anypoint platform product.

**Workaround:** To download the application JAR file, manually append the download link with `.jar` extension.

For the list of known issues across Communications Cloud TM Forum APIs, see [Known Issues](https://developer.salesforce.com/docs/industries/communications/known_issues.md).
