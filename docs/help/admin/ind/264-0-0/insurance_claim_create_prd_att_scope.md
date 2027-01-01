---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 351ea332888a9270a3813d6047c4caa127647d9165c98bdb4730a086cb9c6329
title: Create a Product Attribute Scope
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_create_prd_att_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_create_prd_att_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45a7a9f45d0ea9e67614e3e133d14313cc200a662b96f177bbecc87acdf0e425
description: Follow these steps to create a new Product Attribute Scope.
products:
  - Insurance
release: "264"
---
# Create a Product Attribute Scope

Follow these steps to create a new Product Attribute Scope.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d295129e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d295129e60 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Attribute Scopes**.
2. Click **New**.
3. Enter a Name.
4. Select a **Category**.
5. Select a **Scope**.
    
    **Policy:** This attribute value describes a limit or deductible that is aggregated across a whole policy.
    
    **Policy Coverage:** This attribute value describes a limit or deductible that is aggregated for one coverage on a policy.
    
    **Claim:** This attribute value describes a limit or deductible that applies per claim.
    
    **Claim Coverage:** This attribute value describes a limit or deductible that applies per claim coverages.
6. Select Applicable Actions.
    
    To choose the appropriate actions, think about when you want your system to evaluate the attribute.
7. Select an Item Type.
    
    **Any:** Track a limit marked with the Any item type for a claim coverage where the claim item's product specification type is either ClaimDamage or ClaimInjury.
    
    **Property:** Track a limit marked with the Property item type for a claim coverage where the claim item's product specification type is ClaimDamage.
    
    **Injury:** Track a limit marked with the Injury item type for a claim coverage where the claim item's product specification type is ClaimInjury.
8. For Duration Type, select when the policy limits are reset.
    1. For the Policy or Policy Coverage scope, select one of these duration types.
        
        - Calendar Year: Policy limits reset at the end of a calendar year.
        - Custom Override: Policy limits reset at a specified override date. Specify the Override Month and Override Date.
        - Lifetime: Policy limits don’t reset during the policy’s lifetime.
        - Policy Term: Policy limits reset on renewal at the end of the policy term.
    2. For the Claim or Claim Coverage scope, select Policy Term as the duration type.
9. Save your changes.