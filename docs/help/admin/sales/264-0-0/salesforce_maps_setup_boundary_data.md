---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0556df9caa61a3dbcf6347f12aea000f8b999c35894526d403c812cd578594f
title: Boundary Data Updates for Salesforce Maps Shape Layers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_boundary_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_boundary_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1944224c3a036ae1f3035b311755ac8fa31744b9ebabf927e5facdc3b3888ad
description: Third-party vendors provide boundary data in Salesforce Maps, such as zip codes. These vendors validate the information with governmental and administrative sources. Updates take several months to appear in Salesforce Maps.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Boundary Data Updates for Salesforce Maps Shape Layers

Third-party vendors provide boundary data in Salesforce Maps, such as zip codes. These vendors validate the information with governmental and administrative sources. Updates take several months to appear in Salesforce Maps.

## Update Frequency by Region

Update schedules vary by region.

 
| REGION | UPDATE FREQUENCY |
| --- | --- |
| North America and Western Europe | Vendors receive monthly or quarterly updates from governmental sources. |
| Other Regions | Update schedules vary by country and don't follow a regular cadence. |

## How Boundary Updates Reach Salesforce Maps

- Third-party vendors validate boundary data with governmental and administrative sources for each country.
- Salesforce receives the validated data from vendors.
- Salesforce tests and validates the data.
- Salesforce releases updated boundaries in the next major release.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/images/icon_example.png)

Example

After Salesforce releases new boundaries, add them to new and existing Shape Layers. See the Salesforce Release Notes for information about when to expect updated boundary data.