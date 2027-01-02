---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f98d9e1dccc52c3d2198c6d5c5c8d1fbecc35252dbaf8ef12b4b288b3e9a7cb
title: "Commerce: Order Delivery Method Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-orderdelivery.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-orderdelivery.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8960016808c6de418eb5ce628b77a448dd3445c5d05f400c55bf765ef268e65
products:
  - Data 360
---
# Commerce: Order Delivery Method Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Order Delivery Method data is a standardized method for transferring purchased products or services to the fulfillment destination. A delivery method characterized by the type of transportation used and by the delivering organization or group.

## DLO to DMO Mapping

These data mappings relate to the OrderDeliveryMethod object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field        | DLO Data Type | DMO                 | DMO Field Name                 |
| ---------------- | ------------- | ------------------- | ------------------------------ |
| Id               | ID            | OrderDeliveryMethod | id                             |
| Name             | string        | OrderDeliveryMethod | Name                           |
| ProductId        | reference     | OrderDeliveryMethod | ProductId                      |
| Carrier          | picklist      | OrderDeliveryMethod | OrderDeliverySupplierAccountId |
| ClassOfService   | picklist      | OrderDeliveryMethod | SupplierClassOfService         |
| Description      | textarea      | OrderDeliveryMethod | Description                    |
| CreatedDate      | dateTime      | OrderDeliveryMethod | CreatedDate                    |
| LastModifiedDate | dateTime      | OrderDeliveryMethod | LastModifiedDate               |
