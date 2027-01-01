---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97fd05830e07bfb798876bce6e97ec103105008618e2d17d1d16c2ab4b5e9ecd
title: Adding a New Field to Field Mapper
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_adding_a_new_field_to_field_mapper.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_adding_a_new_field_to_field_mapper.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d194538c206b605c0e2717dc2a54be1ed9acb43387058dce61b79211b09898a
description: Field Mapper is preconfigured to map all the available fields between objects. If you add fields to the Asset, Opportunity, Quote, or Order objects, use Field Mapper to map them between objects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Adding a New Field to Field Mapper

Field Mapper is preconfigured to map all the available fields between objects. If you add fields to the Asset, Opportunity, Quote, or Order objects, use Field Mapper to map them between objects.

Make sure to record the mappings you add and edit so that you can restore them on the next upgrade of Salesforce Industries Communications when you run the Field Maps Maintenance job.

1. Go to the Field Mapper tab.
2. Select the **Source Object** and **Destination Object**—for example, **OpportunityLineItem**, **OrderItem**, **Asset**, or **QuoteLineItem**.
    
    ![OpportunityLineItem](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_fieldmapper_addfield.jpg)
3. Click **Load Settings**.
    
    The Fields Map displays the fields that can be mapped. Fields on the left are fields in the source object—in this example, Opportunity. Fields on the right are fields in the destination object—Quote. The specific fields you see depend on how your org is set up.
    
    To map a field from an opportunity to a quote, you must select the fields to map from the opportunity list on the left and select the field from the quote on the right.
4. Click **Add**.
5. In the **Fields Map** list, click **Select**.
    
    The **Field Selection** dialog box opens.
    
    ![The Field Selection dialog has a selectable, scrollable list of fields and Save and Cancel buttons.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_fieldselection_abo.jpg)
6. Click **Select**.
7. Select the new field on the source object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    You can also select a relational field on the source object—for example, **Product2.Name**.
8. The option you select in the first column may expose more columns. If so, select the appropriate option.
9. Repeat steps 5 through 8 for each field to map.
    
    ![Multiple Opportunity Product fields are mapped to multiple Quote Line Item fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_fieldmapper.jpg)
10. Click **Save**.
11. Select the field in the destination object to map.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    If you are unable to see Field Mapper, log in to your System Admin profile, click the Edit tab and select unhide Field Mapper.
    
    Except for ID fields, which can be mapped to fields of type reference, fields can only be mapped to fields of the same type.
12. Click **Save**.
13. To add filters to mapped fields, go to [Add a Filter to the Field Mapper](https://help.salesforce.com/s/articleView?id=ind.comms_adding_a_filter_to_field_mapper.htm&release=264.0.0&type=5 "You can filter or limit source fields based on the configured conditions.").