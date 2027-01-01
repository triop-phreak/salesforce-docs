---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb753a8f42f756d999c10ac9d8ffa3b65e7f992f9e42e439b0c4bdf60bd8eb73
title: Change an Account Manager Target’s Owner
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/user_account_manager_target_change_ownership.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.user_account_manager_target_change_ownership.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a30ad386190738c50956e48f29a50fa714cdf28170bf1d8faf5a90593b99d76
description: You can change the owner of an account manager target. If a user other than the record creator needs to modify the Target Value, you must first change the record's owner to that user.
products:
  - Manufacturing
release: "264"
---
# Change an Account Manager Target’s Owner

You can change the owner of an account manager target. If a user other than the record creator needs to modify the Target Value, you must first change the record's owner to that user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48363e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48363e66 ">To modify account manager targets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48363e66 ">Read, Edit permissions on Account Manager Target</td>

          </tr>
        </tbody>
      </table>

1. In an account manager target's record page, click **Change Owner**.
    
    ![Change owner button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_amt_change_target_owner.png)
2. Search and select a new owner.
    
    ![Change target record owner](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_amt_change_owner_window.png)
3. To notify the new owner, select **Send notification email**.
4. Click **Submit**.