---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef30ac74d27b25ea1f144ad289573be1322ef16c4422f0dd9ef663be2dc99f02
title: "Commerce: Payment Method Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-paymentmethod.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-paymentmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db81ef5688717bd6f5d568a854106a91cb00563fc6f8ea4f120587addff27417
products:
  - Data 360
---
# Commerce: Payment Method Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Payment Method data refers to the method for a buyer to compensate a seller for a purchased good or service.

## DLO to DMO Mapping

These data mappings relate to the PaymentMethod object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field | DLO Field Data Type | DMO           | DMO Field Name      |
| --------- | ------------------- | ------------- | ------------------- |
| Id        | ID                  | PaymentMethod | id                  |
| AccountId | reference           | PaymentMethod | AccountId           |
| Status    | picklist            | PaymentMethod | PaymentMethodStatus |
