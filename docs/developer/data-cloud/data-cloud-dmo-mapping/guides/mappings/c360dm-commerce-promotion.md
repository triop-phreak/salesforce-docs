---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2fb6d94f635a581744e3252cdb833c5f5c2d9efe3c52b2d7aeef7971c50aea0
title: "Commerce: Promotion Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-promotion.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-promotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3542b273a7d2cc4b8eee0394e292dd590e1e83cdffd91689373c592b576e4b09
products:
  - Data 360
---
# Commerce: Promotion Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Promotion data is any type of marketing communication used to inform or persuade target audiences of the merits of a product, service, brand, or issue.

## DLO to DMO Mapping

These data mappings relate to the Promotion object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field           | DLO Field Data Type | DMO       | DMO Field Name            |
| ------------------- | ------------------- | --------- | ------------------------- |
| Id                  | ID                  | Promotion | id                        |
| CurrencyIsoCode     | picklist            | Promotion | LoyaltyProgramCurrencyId  |
|                     |                     |           | CurrencyId                |
| DisplayName         | string              | Promotion | DisplayName               |
| Objective           | textarea            | Promotion | ObjectiveText             |
| Description         | string              | Promotion | Description               |
| EndDateTime         | dateTime            | Promotion | EndDate                   |
| StartDateTime       | dateTime            | Promotion | StartDate                 |
| IsActive            | boolean             | Promotion | IsActive                  |
| IsAutomatic         | boolean             | Promotion | IsAutomatic               |
| IsCommercePromotion | boolean             | Promotion | IsCommercePromotion       |
| Name                | string              | Promotion | Name                      |
| PriorityNumber      | int                 | Promotion | EvaluationOrderRankNbr    |
| QualifierCriteria   | picklist            | Promotion | DiscountExclusivityTypeId |
| CreatedDate         | dateTime            | Promotion | CreatedDate               |
| LastModifiedDate    | dateTime            | Promotion | LastModifiedDate          |
