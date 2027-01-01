---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bfa0f88e2ef80ac8d580f00637cfe597a8fed1efd7fcb8ebab15044a8da0703
title: Editing Field Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_editing_field_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_editing_field_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebb2d04125a67ce2e45401ded5627d8dbf45ea860f276d585fcd8cca7494dd29
description: You can go to the Field Mapper and select the field mappings you want to edit for the objects involved.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Editing Field Mappings

You can go to the Field Mapper and select the field mappings you want to edit for the objects involved.

Field Mapper creates entries in the Custom Field Map custom setting. However, to edit field mappings, you go back into Field Mapper and select field mappings to edit such as for the Opportunity object and the Contract object.

Make sure to record the mappings you add and edit so that you can restore them on the next upgrade of Salesforce Industries Communications when you run the Field Maps Maintenance job.

To edit field mappings:

1. Go to the Field Mapper tab.
2. From the **Source Object** list, select the source object with the fields to edit.
3. From the **Destination Object** list, select the destination object with the fields to edit.
4. Click **Load Settings**.
    
    Fields on the left are fields in the source object. Fields on the right are fields in the destination object. The specific fields you see depends on how your org is set up.
5. Follow the instructions in [Add a New Field to the Field Mapper](https://help.salesforce.com/s/articleView?id=ind.comms_adding_a_new_field_to_field_mapper.htm&release=264.0.0&type=5 "Field Mapper is preconfigured to map all the available fields between objects. If you add fields to the Asset, Opportunity, Quote, or Order objects, use Field Mapper to map them between objects.") to select fields.
6. When you are done editing fields, click **Save**.