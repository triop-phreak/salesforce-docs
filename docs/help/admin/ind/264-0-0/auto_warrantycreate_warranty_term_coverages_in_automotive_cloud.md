---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3588ebfe0c32276d09ae89c1475fdf53ec1a85a4652f7be26601e400899d8b13
title: Create Warranty Term Coverages in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_warrantycreate_warranty_term_coverages_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_warrantycreate_warranty_term_coverages_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa27d10be8e8523f27c80db7f48831177dae227bb701eae101a50e29a42b8e8c
description: Define warranty term coverages to introduce greater granularity and flexibility to your rules on warranty eligibility and entitlement. You can extend or restrict the coverage of a warranty term based on product fault, labor effort required, or part of the product. Specify the part of a product or the product labor code or fault code to be included or excluded in the coverage of a warranty term.
products:
  - Automotive
release: "264"
---
# Create Warranty Term Coverages in Automotive Cloud

Define warranty term coverages to introduce greater granularity and flexibility to your rules on warranty eligibility and entitlement. You can extend or restrict the coverage of a warranty term based on product fault, labor effort required, or part of the product. Specify the part of a product or the product labor code or fault code to be included or excluded in the coverage of a warranty term.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d134930e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134930e63 ">To create warranty term coverages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134930e63 ">Warranty Lifecycle Management permission set</td>

          </tr>
        </tbody>
      </table>

1. From a Warranty Term record, on the Warranty Term Coverages related list of the Related tab, click **New**.
2. To change the warranty term, specify a warranty term.
3. To specify the part of the product to be included or excluded from the coverage of the warranty term, enter a product part.
4. To specify the product labor code or fault code to be included or excluded from the coverage of the warranty term, enter a covered code.
5. To indicate whether the product part or covered code is excluded from the coverage of the warranty term, select **Excluded**.
6. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

The warranty manager at Thomas Railways Equipment, Inc., a manufacturer, defines a warranty term called Pneumatic Drill Standard Warranty to cover their Pneumatic Drill product. She creates a product warranty term to assign the warranty term to the Pneumatic Drill product.

To exclude the motor unit part of the Pneumatic Drill product from the coverage of the warranty term, she creates a warranty term coverage with the following details:

- Warranty Term: Pneumatic Drill Standard Warranty
- Product Part: Pneumatic Drill Motor Head
- Excluded: True

To include assembly unit repairs to the coverage of the warranty term, she creates a warranty term coverage with the following details:

- Warranty Term: Pneumatic Drill Standard Warranty
- Covered Code: Drill Assembly Unit Repair
- Excluded: False