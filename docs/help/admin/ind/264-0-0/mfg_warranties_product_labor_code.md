---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6381a59e9f1083a38f2d4e1c71b5b924a10f7c4ee3f0e24705e39be1becc6fbf
title: Create a Product Labor Code
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_product_labor_code.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_product_labor_code.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f46b905f82d50e471b092b1ed45e94e784ac248f0c1ae3911c902579485d8a5d
description: Define product labor code to standardize the type of labor services your company offers with their estimated effort. You can specify product labor codes in warranty term coverages to extend or restrict the labor services that are covered under a warranty term.
products:
  - Manufacturing
release: "264"
---
# Create a Product Labor Code

Define product labor code to standardize the type of labor services your company offers with their estimated effort. You can specify product labor codes in warranty term coverages to extend or restrict the labor services that are covered under a warranty term.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18915e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18915e63 ">To create and update Product Fault Codes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18915e63 ">Warranty Lifecycle Management permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Labor Codes**.
2. Click **New**.
3. For Labor Code, specify a code set.
4. Specify the product or product family to be associated with the product labor code.
5. To specify the estimated hours of labor effort, enter an estimated effort.
6. Save your changes.
    
    ![A Product Labor Code record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/product_labor_code.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example

The warranty manager at Thomas Railways Equipment, Inc., a manufacturer, defines two product labor codes.

- Product Labor Code 1
    - Labor Code: Drill Head Replacement
    - Product: Pneumatic Drill
    - Estimated Effort: 12
- Product Labor Code 2
    - Fault Code: Torque Control Repair
    - Product Family: Hydraulic Drill
    - Estimated Effort: 8