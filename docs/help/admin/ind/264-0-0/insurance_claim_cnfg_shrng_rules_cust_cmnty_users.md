---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef7a5df3bfbbc84bc75f0010cd69787cd70f4015241d990dc5fae66c1cf58fe5
title: Configure Sharing Rules for Customer Community Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_cnfg_shrng_rules_cust_cmnty_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_cnfg_shrng_rules_cust_cmnty_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4b1b825ac91861701f89aa0fa303ef35ed4c50ddd62073cb81b04c5417284ca
description: Sharing rules give customer community users access to records that are relevant for using claim workflow rules.
products:
  - Insurance
release: "264"
---
# Configure Sharing Rules for Customer Community Users

Sharing rules give customer community users access to records that are relevant for using claim workflow rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d256704e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d256704e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Sharing Settings**.
2. Click **Edit**.
3. Now set these object values for the default internal access and default external access:
    
      
    | object | default internal access | default external access |
    | --- | --- | --- |
    | Stage Transition Underwriting Evaluation | Public Read & Write | Public Read & Write |
    | Underwriting Rule Group | Public Read Only | Public Read Only |
4. Save your changes.