---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb883ba0394f69f08ca4ae421c199ad63d04d72c489395bacc3df030c3fdfe0b
title: Create Code Sets and Code Set Relationships in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_warrantycreate_codesets_and_codeset_relationships_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_warrantycreate_codesets_and_codeset_relationships_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72f088e7c28799c9d73c18b9b7ef6e6ac543f999fd362d13e513bff76b3c7501
description: Use code sets and code set relationships to establish a set of service standards that can be accurately and consistently used in various operations and digital records. Define code sets to standardize labor activities, product defects, and expenses. Define code set relationships between product fault codes and product labor codes to identify the possible product defects and the type of effort required to resolve the defects.
products:
  - Automotive
release: "264"
---
# Create Code Sets and Code Set Relationships in Automotive Cloud

Use code sets and code set relationships to establish a set of service standards that can be accurately and consistently used in various operations and digital records. Define code sets to standardize labor activities, product defects, and expenses. Define code set relationships between product fault codes and product labor codes to identify the possible product defects and the type of effort required to resolve the defects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93576e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93576e63 ">To create code sets and code set relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93576e63 ">Warranty Lifecycle Management permission set</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_important.png)

Important Here we show you how you manually create code sets and code set relationships. It’s more likely that your admin imports code sets from external source systems via the Data Loader or other import mechanisms.

1. To create a code set, follow these steps:
    1. From the App Launcher, find and select **Code Set**.
    2. Click **New**.
    3. Enter a code name.
    4. To identify the context of the code, update the Source System and System Version fields.
    5. Enter the code.
    6. For code set type, select **Product Fault Code** or **Product Labor Code**.
    7. Enter effective start and end dates for the code set.
    8. If the code set is selected manually by a user instead of being selected by an automated process, select **Primary**.
    9. Select **Active**.
    10. Click **Save**.
2. To create a code set relationship, follow these steps:
    1. From the App Launcher, find and select **Codeset Relationships**.
    2. Click **New**.
    3. For Codeset, specify a code set.
        
        For example, specify a product fault code.
    4. For Related Codeset, specify the code set that’s to be associated with the other code set.
        
        For example, specify a product labor code.
    5. For Codeset Type, select the type of the code set.
    6. For Related Codeset Type, specify the type of the code set that’s to be associated with the other code set.
    7. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

The warranty manager at Neo Motors, an original equipment manufacturer, defines two code set relationships.

- Codeset Relationship 1
    - Codeset: Overheating Engine
    - Codeset Type: Product Fault Code
    - Related Codeset: Coolant Refill
    - Related Codeset Type: Product Labor Code
- Codeset Relationship 2
    - Codeset: Damaged Headlights
    - Codeset Type: Product Fault Code
    - Related Codeset: Headlight Repair
    - Related Codeset Type: Product Labor Code