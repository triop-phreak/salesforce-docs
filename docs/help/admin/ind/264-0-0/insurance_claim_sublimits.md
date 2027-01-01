---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 973fe428c1eae35aeedd9a6cb3e90c2214432de580021c3a6a0efb82c2e2b071
title: Create Product Mapped Scopes and Assign Sublimits with Benefit Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_sublimits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_sublimits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7256dcde9838c3661c8552cb96f9a1d2c507f3a73aeb85a19082f1b697bd8c81
description: Some product attributes have sublimits that are defined as subcoverages. Configure a mapped scope for these subcoverages by defining them as subcoverages and them mapping them to the parent mapped scope.
products:
  - Insurance
release: "264"
---
# Create Product Mapped Scopes and Assign Sublimits with Benefit Types

Some product attributes have sublimits that are defined as subcoverages. Configure a mapped scope for these subcoverages by defining them as subcoverages and them mapping them to the parent mapped scope.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d130356e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d130356e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app's home page, click **Products**.
2. From the product list view page, click the policy root product. For example, Auto Silver.
3. Navigate to the Attribute Mapping tab.
4. Click **Assign**.
5. Select the product attribute.
6. Click **Subcoverage**.
7. Enter the Benefit name.
8. Select the parent mapped scope.
    
    ![Select subcoverage and parent mapped scope.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/ins_claims_sc.png)
9. Click **Next**.
10. From the product attribute scope list view, select the product attribute scope.
    
    ![Select the PAS for the product attribute.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/ins_claims_pams_sc.png)
11. Save your changes.