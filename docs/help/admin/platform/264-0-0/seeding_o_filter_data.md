---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02772b2a45af3c7c1931cd5634b367ece0c1c3ba9a097e54bb0e7e5cf8caff96
title: Filter Salesforce Data for Seeding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_filter_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_filter_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b497cbf47c57b9fbe26c2462aeb51b798d6012c8f2ffaed5aab70edf621c4dd
description: Control the number, order, and type of records that are seeded for a selected template object.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Filter Salesforce Data for Seeding

Control the number, order, and type of records that are seeded for a selected template object.

## Limit and Order Records

1. In the Template Builder tab of a selected template, click Edit.
    
    The template transitions to Edit mode.
2. Display the Filters window for an object using one of the following methods:
    - In the object, click the filter icon.
    - In the object, click the three dots button to display its node context menu. Then, in the menu, click Filter.
3. In the Limit/Coverage section, do the following:
    1. From the drop-down menu, select one of following options:
        
        - No limit - Do not limit the number of records that are retrieved for the object. All of the object's records are retrieved.
        - limit to the oldest... - Limit the number of records that are retrieved for the object to the oldest <n> records, based on the creation date.
        - limit to the newest... - Limit the number of records that are retrieved for the object to the newest <n> records, based on the creation date.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
        
        Note Note that the Sample for coverage... option provides different functionality that is explained in the topic that follows this one.
    2. Enter the maximum number of records (the <n> value) to apply to the limit that you defined in the previous step.
4. Click Save.

## Sample for Coverage

Filter object records using the Sample for coverage option. This option is only available for use with root objects. Sample for coverage filtering enables you to ensure that your seeding job will contain a heterogeneous set of records for the specified object. For example, if you need a set of Accounts where each account has different Account Type and Account Source values, then you would select both these fields - Account Type and Account Source - to use in the Sample for coverage.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_important.png)

Important When you use the Sample for coverage option to filter records of a root object, you can only filter object fields that have a finite number of options. Currently, the supported field types are Boolean, CheckBox, and Picklist.

1. In the Template Builder tab of a selected template, click Edit.
    
    The template transitions to Edit mode.
2. Display the Filters window for an object, using one of the following methods:
    - In the object, click the filter icon.
    - In the object, click the three dots button to display its node context menu. Then, in the menu, click Filter.
3. From the Limit/Coverage section drop-down menu, select Sample for coverage.
4. For the object whose data you are filtering, do the following:
    1. Enter the maximum number of object records to retrieve for each field value.
    2. From the Select a field drop-down menu, select a record field. You must select a minimum of one record field.
    3. To add another record field, click the +, which displays to the right of the most recently populated field. Then, repeat step 4b. You can add a maximum of two additional record fields for a combined total of three record fields.
5. Click Save.