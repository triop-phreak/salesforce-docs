---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ddffbfe394ec25b06a9a71ab8e1204228112790230064c8745b93d7718760dc
title: Configure Rule Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_cnfg_rule_libry.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_cnfg_rule_libry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d01d87fd221803d7022c0c75343675b0d7cbaf358ad7b11caebadfd927a25a91
description: Rule creation requires a rule library. This library stores and runs the rules in the engine.
products:
  - Insurance
release: "264"
---
# Configure Rule Library

Rule creation requires a rule library. This library stores and runs the rules in the engine.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d376550e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d376550e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Rule Libraries**.
2. Click **New**.
3. Enter a name and API name for the rule library.
4. Select the usage type as **Claim Workflow**.
5. Enter the context definition name.
    
    The context definition for Claims is Claim Context and the developer name is ClaimContext\_\_stdctx. This is the standard file-based context definition.
6. Save the changes.