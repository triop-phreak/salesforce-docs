---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 515a695c8b40f79680df077abd43df701a8b268b0e18e8ca8435148b7f56cb15
title: Set Filter Criteria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_record_filtering.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_record_filtering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04d8796323d784859d05adc684c00fbc31f6a0014231c0ca97da4e96a1a01759
description: Target specific data records for masking to meet business requirements and security goals.
products:
  - Salesforce Platform
release: "264"
---
# Set Filter Criteria

Target specific data records for masking to meet business requirements and security goals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask managed package (Legacy) add-on license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note This content relates to the Data Mask managed package. Read about Accelerate and Anonymize in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

Use this feature to:

- Reduce the time taken to mask a sandbox by anonymizing only selected data.
- Gain finer grained control over your Data Masking configuration.
- Incrementally mask newly added data, saving time.

You can define data filters when setting mask rules on the **Configure Masking** page.

1. To only mask data that meets the filtering criteria, switch **Data Filter** to **Active**.
2. Select one of more fields to apply the filter to.
3. Select the operator to apply to the field. You can choose from:
    
     
    | Field Type | Available Operators |
    | --- | --- |
    | All fields | equals, does not equal |
    | TEXT (STRING), ID | is null, is not null |
    | DATETIME | is before, is within, is after |
    | PICKLIST VALUE (STRING) | is null, is not null |
    | INTEGER, DOUBLE | is less than, is less than or equal to, is greater than, is greater than or equal to, is null, is not null |
4. If necessary, add more conditions, and repeat steps 3 and 4.
5. To create a filter criteria, enter the condition logic. For example, 1 AND (2 OR 3).
6. Optionally, to preview your query in SOQL, click **Query Preview**.

![Examples of Filtering Criteria to Narrow Which Records Are Masked](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_example.png)

Examples of Filtering Criteria to Narrow Which Records Are Masked

- Set filter criteria on the **CreatedDate** field to mask only newly created records by setting the **is after** operator to a recent date.
- Set filter criteria on the **SystemModstamp** field to mask data that was excluded from previous masking by setting the **is before** operator to the date of last masking

Before you finalize your record filtering choices, we recommend that you take these steps:

- To make sure that it returns a result, test the query on Postman or dev console.
- Create one or more records to test incremental masking with a date filter on the object.
- When a sandbox is created, **CreatedDate** represents the record creation date and **SystemModstamp** represents the last modified date in the production org.