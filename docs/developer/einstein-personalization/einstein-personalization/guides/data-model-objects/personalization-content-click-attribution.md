---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cdd790de3b841353c062980b3be168047c2d38dcc38f28569b562be8bcdc033
title: Personalization Content Last Touch View-Based Attribution DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/data-model-objects/personalization-content-click-attribution.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalization-content-click-attribution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a947ca200b2a8b681c50f3f73892a35474b9797e196fb939d7aed5eb7ba27233
products:
  - Salesforce Personalization
---
# Personalization Content Last Touch View-Based Attribution DMO

The Personalization Content Last Touch View-Based Attribution Data Model Object (DMO) captures last-touch engagement data attributed to viewing personalized content. The data is aggregated by content.

## Object API Name

`PersnlContentLastTouchViewAttr__dlm`

## Primary Key

Personalization Attribution Primary Key (`PersonalizationAttrPk__c`)

## All Fields

| Field Name                    | Field API Name                   | Description                                                                                                       | Data Type |
| ----------------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------- | --------- |
| Internal Organization         | `InternalOrganization__c`        | Reference ID to the business unit or other internal organization that owns the business account.                  | text      |
| Data Source                   | `DataSource__c`                  | Reference ID for the logical name for a system that is the source of records identified by an external record ID. | text      |
| Data Source Object            | `DataSourceObject__c`            | Reference ID for the logical name of the object where this record came from.                                      | text      |
| Attribution Date              | `PersonalizationAttrDate__c`     | Date and time that the attribution occurred.                                                                      | dateTime  |
| Data Space                    | `DataSpace__c`                   | The data space associated with this DMO                                                                           | text      |
| Root Personalization Point    | `RootPersonalizationPoint__c`    | Personalization point where the attribution occurred.                                                             | text      |
| Personalization Decision      | `PersonalizationDecision__c`     | Personalization Decision associated with the Personalization point.                                               | text      |
| Personalizer                  | `Personalizer__c`                | Personalizer used for the personalized response.                                                                  | text      |
| Content Object Record ID      | `ContentObjectRecordId`          | Record ID associated with this DMO.                                                                               | text      |
| Unique Profile Count          | `UniqueProfileCount__c`          | Total number of unique Personalization profiles (visitors) that interacted with the Personalization Point.        | number    |
| Personalization Request Count | `PersonalizationRequestCount__c` | Total number of Personalization requests launched from the Personalization Point.                                 | number    |
| Attributed Clicks             | `AttributedClickCount__c`        | Number of clicks attributed to a particular stage in the defined personalization process.                         | number    |
| Attributed Orders             | `AttributedOrderCount__c`        | Number of orders attributed to a particular stage in the defined personalization process.                         | number    |
| Attributed Carts              | `AttributedCartsCount__c`        | Number of carts attributed to a particular stage in the defined personalization process.                          | number    |
| Attributed Revenue            | `AttributedRevenue__c`           | Revenue attributed to the personalization point.                                                                  | number    |
| Attributed Orders Placed      | `AttributedOrdersPlaced__c`      | Number of placed orders attributed to a particular stage in the defined personalization process.                  | number    |
