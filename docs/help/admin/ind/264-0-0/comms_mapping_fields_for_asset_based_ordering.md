---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1331c7504eacdd6fdcb8760ec82e06343e3cf3b0e24e54a001d946232d3e59e
title: Mapping Fields for Asset-Based Ordering
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_mapping_fields_for_asset_based_ordering.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_mapping_fields_for_asset_based_ordering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8acf0d7fb1d8aa51cec6e1dd706d0365a7a96fb55388fd3fe43b5977c979713c
description: Asset-based ordering uses Field Mapper to move data between opportunities, orders, quotes, and assets.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Mapping Fields for Asset-Based Ordering

Asset-based ordering uses Field Mapper to move data between opportunities, orders, quotes, and assets.

Field Mapper maps fields from one object to another to move it between objects. Salesforce provides a base set of field mappings as part of the ​Salesforce Industries Communications, Media, and Energy package. You must map any additional fields to and from the following objects, as required:

- Opportunity to Quote
- Quote to Order
- Order Products to Asset
- Asset to Quote Line Item
- Asset to Order Product
- Opportunity Product to Quote Line Item
- Quote Line Item to Order Product

You can reset default field mappings by running the [Field Maps Maintenance](https://help.salesforce.com/s/articleView?id=ind.comms_field_maps_maintenance.htm&language=en_US) job.

To map fields for asset-based ordering:

1. Go to the Field Mapper tab.
2. From the **Source Object** picklist, select **Opportunity**.
3. From the **Destination Object** picklist, select **Quote**.
    
    ![The Source Object is set to Opportunity<Opportunity> and the Destination Object is set to Quote<Quote>.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_fieldmapper_oppquote.jpg)
4. Click **Load Settings**.
    
    Fields on the left are fields in the source object—Opportunity. Fields on the right are fields in the destination object—Quote. The specific fields you see depends on how your org is set up.
    
    To map a field from the opportunity to the quote, you must select the fields to map from the Opportunity list on the left and select the field from the Quote on the right.
5. Click **Add**.
6. In the **Fields Map** list, click **Select**.
    
    The **Field Selection** dialog box opens.
    
    ![The Field Selection dialog has a selectable, scrollable list of fields and Save and Cancel buttons.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_fieldselection_abo.jpg)
7. Select the appropriate field.
    
    The option you select in the first column may expose more columns.
8. Continue to select the appropriate fields.
9. Repeat steps 5 through 8 for each field to map.
10. When you are done mapping fields, click **Save**.
    
    ![Mapped fields are NumberOfContractedMonths, ShippingState, ShippingPostalCode, OriginatingChannel, and FrameContractId.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_fieldmapper_abo_oppquote.jpg)
11. From the **Source Object** picklist, select **Quote**.
12. From the **Destination Object** picklist, select **Order**.
13. Repeat steps 4 through 10. Continue this procedure until you have mapped all of the object fields.