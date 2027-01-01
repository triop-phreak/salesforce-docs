---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6285c2c3b2be2403f6652a754ea485678950d7549d63e16024b79e7bfaed72c3
title: Create a Data Filter from a Data Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_create_data_extension_data_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_data_extension_data_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10580e3c7cf5211d6260e74699290f82324ee6341af194ac073691a841d51bdd
description: Follow these steps to create a data filter from a data extension in Email Studio.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Data Filter from a Data Extension

Follow these steps to create a data filter from a data extension in Email Studio.

Create the measures that include the data filter definition.

1. Choose **Subscribers** | **Data Filters**.
2. Click **Create**.
3. To filter records from a data extension, choose **Data Extension**. To create a filter based on profiles attributes from a list, choose **Profile Attribute**.
4. Click **OK**.
5. Choose a source data extension to filter.
6. Click **OK**.
7. Drag **Fields**, **Measure**, or saved filters to the Create Filter canvas.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)
    
    Note For date fields, choose **Account Time Zone** to use the time zone for the account. Leave **Account Time Zone** unchecked to use Central Standard Time. Up to 10 characters are allowed for the Decimal Data type when creating a Data Filters from a Data Extension.
8. Choose an **AND** or an **OR** operator and save. You can group your criteria by hovering over the grouping operator so that it turns a darker blue, then click to change the operator.
    
    - If you choose AND, the subscriber must meet all criteria to be included in the filter.
    - If you choose OR, the subscriber must meet at least one of the criteria to be included in the filter.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)
    
    Note Choose an operator that makes sense with the type of attribute you chose. For example, don’t use the less than operator with a text attribute. For date attributes, only the ‘is equal to,’ ‘is not equal to,’ ‘is greater than’ and ‘is less than’ operators are supported.
9. Enter a name and description.
10. Select a folder location and save.

Include the filter definition when you create a group filter or a filter activity.