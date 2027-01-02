---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1d3af44288e8d86b95a4e912933bf7c324d6494a02af4c5b7a78de90ee6808f
title: Unified Catalog Business APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/unified-catalog-apis-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/unified-catalog-apis-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c228738f2bf74acd4f0857efcf7b0a0a6ae5e25ac857591567d0752d0c75e06
products:
  - Industry Solutions
---

# Unified Catalog Business APIs

Use Unified Catalog APIs to access catalog data and related business rules used in service automation workflows. These APIs enable client applications to retrieve catalog entities and eligibility rules in a consistent and versioned manner. They are designed to support scalable integrations without requiring catalog-specific logic in consuming systems.

These sections list the available resources.

| Resource                                                                                                                                                       | Description                                                                                                     |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| [`/connect/service-automation/eligibility-rule`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/connect-resources-eligibility-rule.md) (POST)                                                       | Create and update rules associated with decision tables.                                                        |
| [`/connect/service-automation/eligibility-rule-metadata`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/connect-resources-eligibility-rule-metadata.md) (GET)                                      | Get metadata details of a decision table based on the provided expression set ID, type, and qualification type. |
| [`/connect/service-automation/service-request/service-catalog-request`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/connect-resources-service-catalog-request.md) (POST)                         | Create a service catalog request for a specified product and business context.                                  |
| [`/connect/service-automation/service-request/service-catalog-request/{serviceRequestId}`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/connect-resources-service-catalog-request-by-id.md) (GET) | Retrieve a service catalog request by ID, or update the request payload and related attributes.                 |
| [`/connect/service-automation/service-catalog-requests`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/connect-resources-service-catalog-requests.md) (PATCH)                                      | Update an existing service catalog request by sending only the attributes that changed.                         |

- **[Resources](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/unified-catalog-business-apis-resources.md)**

  Learn more about the available Unified Catalog API resources.

- **[Request Bodies](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/unified-catalog-business-apis-requests.md)**

  Learn more about the available request bodies of Unified Catalog APIs.

- **[Response Bodies](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/unified-catalog-business-apis-responses.md)**

  Learn more about the available response bodies of Unified Catalog APIs.
