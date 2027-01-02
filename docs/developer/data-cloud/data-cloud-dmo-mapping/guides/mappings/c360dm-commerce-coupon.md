---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0bd0ae4b54e0d28379829303d1432184b9aede72f60bc5eb06151bd7ab2b8aa
title: "Commerce: Coupon Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-coupon.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-coupon.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12886591ee5d5a8eb2989b141dbeac2e7025e2db9f243963b32d1d24346dfcfb
products:
  - Data 360
---
# Commerce: Coupon Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Coupon data shows the method for a buyer to compensate a seller for a purchased good or service.

## DLO to DMO Mapping

These data mappings relate to the Coupon object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field       | DLO Field Data Type | DMO                         | DMO Field Name |
| --------------- | ------------------- | --------------------------- | -------------- |
| Id              | ID                  | Coupon and CouponDefinition | id             |
| CurrencyIsoCode | picklist            | Coupon and CouponDefinition | CurrencyCode   |
| CouponCode      | string              | Coupon and CouponDefinition | CouponCode     |
| CouponNumber    | string              | Coupon and CouponDefinition | ScanCode       |
| PromotionId     | reference           | Coupon and CouponDefinition | PromotionId    |
| Status          | picklist            | Coupon and CouponDefinition | CouponStatusId |
