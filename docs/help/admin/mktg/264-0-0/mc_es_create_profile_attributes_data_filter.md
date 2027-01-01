---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46801ace4228de27ffead37b960ad88c240c1aa49bd27eae85add048e2ae838b
title: Create a Marketing Cloud Engagement Data Filter from Profile Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_create_profile_attributes_data_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_profile_attributes_data_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b84bd78d9bcb5ef7a94fa49555b0cffa98ce3184596804ff1090c94be6c3852
description: Follow these steps to create a data filter from profile attributes for subscribers in Email Studio.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Marketing Cloud Engagement Data Filter from Profile Attributes

Follow these steps to create a data filter from profile attributes for subscribers in Email Studio.

Create the data filters that include the data filter definition.

1. Choose **Subscribers** | **Data Filters**.
2. Click **Create**.
3. Choose **Profile Attribute** to create a filter based on profiles attributes or preferences attributes from a list. Choose **Data Extension** to filter records from a data extension.
4. Click **OK**.
5. Drag **Profile & Preference Attributes**, **Filters**, **Measure**, or saved Filters to the Create Filter canvas.
    
    For date fields, select Account Time Zone to use the time zone for the account. Leave Account Time Zone unchecked to use Central Standard Time.
6. Choose an AND or an OR operator and save. To group your criteria, hover over the grouping operator so that it turns a darker blue, and then click to change the operator.
    
    If you choose AND, the subscriber must meet all criteria to be included in the group.
    
    If you choose OR, the subscriber must meet at least one of the criteria to be included in the group.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)
    
    Note Choose an operator that aligns with the type of attribute you chose. For example, don’t use the less than operator with a text attribute. For date attributes, only the ‘is equal to,’ ‘is not equal to,’ ‘is greater than’ and ‘is less than’ operators are supported.
7. Enter a name and description.
8. Choose a folder location and save.

Include the filter definition when you create a group filter or a filter activity.