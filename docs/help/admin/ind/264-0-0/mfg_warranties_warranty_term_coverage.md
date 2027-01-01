---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fad65709a34dbf7fce1ca283af781f094b4e3b81550818201ef8b25ff43b56df
title: Create a Warranty Term Coverage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_warranty_term_coverage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_warranty_term_coverage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5054e31a86556594659bbcad25f8e0ccb28ea05813d33859365aa39f0c0927b4
description: Define warranty term coverages to introduce greater granularity and flexibility to your rules on warranty eligibility and entitlement. You can extend or restrict the coverage of a warranty term based on labor effort required or expenses incurred. Specify the part of a product or the product labor code or expense code to be included or excluded in the coverage of a warranty term.
products:
  - Manufacturing
release: "264"
---
# Create a Warranty Term Coverage

Define warranty term coverages to introduce greater granularity and flexibility to your rules on warranty eligibility and entitlement. You can extend or restrict the coverage of a warranty term based on labor effort required or expenses incurred. Specify the part of a product or the product labor code or expense code to be included or excluded in the coverage of a warranty term.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88049e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88049e63 ">To create Warranty Term Coverages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88049e63 ">Warranty Lifecycle Management permission set</td>

          </tr>
        </tbody>
      </table>

1. From a Warranty Term record, on the Warranty Term Coverages related list of the Related tab, click **New**.
2. To change the warranty term, specify a warranty term.
3. To specify the part of the product to be included or excluded from the coverage of the warranty term, enter a product part.
4. To specify the product labor code or expense code to be included or excluded from the coverage of the warranty term, enter a covered code.
5. To indicate whether the product part or covered code is excluded from the coverage of the warranty term, select **Excluded**.
    
    You can add multiple coverage records for the same warranty term and product part only if
    
    **Excluded**
    
    is selected on all of them or on none of them. For example, if one record has
    
    **Excluded**
    
    selected, all other records for that warranty term and product part must also have it selected. The same rule applies to records with the same warranty term and covered code.
6. Save your changes.
    
    ![An Asset Warranty record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/warranty_term_coverage.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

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