---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f34a5de69074a24ac6947cd8ecf68d734219fb055cb06fea848584eea7c1b25
title: Create a Codeset Relationship
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_codeset_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_codeset_relationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e9703fcc2d09ec3360ccf36d6010a9fa14ba30eef94f8a231708a5f23105275
description: Define codeset relationships to associate a code set with another code set. For example, create codeset relationships between product fault codes and product labor codes to map the combinations of product defects with the different labor services that can rectify them.
products:
  - Manufacturing
release: "264"
---
# Create a Codeset Relationship

Define codeset relationships to associate a code set with another code set. For example, create codeset relationships between product fault codes and product labor codes to map the combinations of product defects with the different labor services that can rectify them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32039e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32039e63 ">To create and update Product Fault Codes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32039e63 ">Warranty Lifecycle Management permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note To select a Codeset Type and a Related Codeset Type for a Codeset Relationship, ensure that your admin has added picklist values for the Code Set Type field on the Code Set object.

1. From the App Launcher, find and select **Codeset Relationships**.
2. Click **New**.
3. For Codeset, specify a code set.
    
    For example, specify a product fault code.
4. For Codeset Type, select the type of the code set.
5. For Related Codeset, specify the code set that’s to be associated with the other code set.
    
    For example, specify a product labor code.
6. For Related Codeset Type, specify the type of the code set that’s to be associated with the other code set.
7. Save your changes.
    
    ![A Codeset Relationship record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/codeset_relationship.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example

The warranty manager at Thomas Railways Equipment, Inc., a manufacturer, defines two codeset relationships.

- Codeset Relationship 1
    - Codeset: Overheating Drill Head
    - Codeset Type: Product Fault Code
    - Related Codeset: Drill Head Replacement
    - Related Codeset Type: Product Labor Code
- Codeset Relationship 2
    - Codeset: Malfunctioning Torque Control
    - Codeset Type: Product Fault Code
    - Related Codeset: Torque Control Repair
    - Related Codeset Type: Product Labor Code