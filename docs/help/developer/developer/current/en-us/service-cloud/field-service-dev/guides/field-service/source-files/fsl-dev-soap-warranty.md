---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24defa399eb8c20239f8d82298393e746bcb511890cd44812a7ba6ec8a9e2437
title: Field Service Warranty Management Data Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/fsl-dev-soap-warranty.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-soap-warranty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6eb0718bbdd385afa2c0d7ed8900199cc90e487dc63b846200df6f65d2bd2136
products:
  - Field Service
---

# Field Service Warranty Management Data Model

Use warranty items to record details of the labor, parts, and expenses, along with any exchange options, that are provided to rectify issues with products sold or installed. Create standard warranties for products and product families and, for products you install, record details of additional or extended warranties along with exclusions and void terms.

**note:** Asterisks in the following diagram signify required fields.

A _warranty term_ is linked to a _product warranty term_ to define the standard warranty offered for a product or product family. When a product is installed, _asset warranty term_ details are created from the standard warranty. An asset warranty term can be associated with a work order, work order line item, case, or entitlement to track actions related to the fulfillment of the warranty term provisions.

![Warranty data model](https://developer.salesforce.com/media/field-service-dev/fsl_dev_warranty.png)

