---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c635e0214bbe16467a2912b24956a7f33f6de65132703c728d1deec70d5061d2
title: Create an Account Manager Target
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/user_account_manager_targets_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cee19b9f603aaf64faa536ab0d259e3348bff774ab5991e8996c027beab2b23b
description: Create an account manager target to help your organization achieve business demands. Account manager targets can be used to manage the sales targets for your organization. You can create targets for yourself or assign targets to your team members.
products:
  - Manufacturing
release: "264"
---
# Create an Account Manager Target

Create an account manager target to help your organization achieve business demands. Account manager targets can be used to manage the sales targets for your organization. You can create targets for yourself or assign targets to your team members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62728e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62728e66 ">To modify account manager targets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62728e66 ">
              <ul>
                <li>View Setup and Configuration</li>

                <li>Read, Edit permissions on Account Manager Target</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Account Manager Targets**.
2. Click **New**.
3. Enter a name for the account manager target.
4. Select a fiscal year.
    
    You can select the current fiscal year, the next fiscal year, or the fiscal year after the next one. The current fiscal year is selected by default. Fiscal year is based on the fiscal year set up in your Salesforce org.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note
    
    Account manager targets are only supported for standard fiscal year and not for custom fiscal year.
5. Select a measure.
    
    Your Salesforce admin can create custom measures for creating targets of currency or non-currency type. You can create targets with various measures for your organization, such as customer satisfaction, net promoter score, product quantity, and more. The revenue measure is provided by default.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note After creating an account manager target, you can change the measure only until it hasn’t been assigned.
6. Enter a target value for the account manager target.
    
    If the target is of Currency measure type, the target value is in the currency of your Salesforce org. If the target is of the Non-Currency measure type, the target value is in units.
    
    ![Create new account manager target](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_amt_new_target.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note Only the creator (owner) of the Account Manager Target record can edit the **Target Value**. Managers or other users higher in the organizational hierarchy cannot edit the Target Value of a record they do not own.
7. Save your work.

You must distribute and assign the targets among your team members.

#### See Also

- [Assign an Account Manager Target](https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_assign.htm&release=264.0.0&type=5 "You can assign an account manager target to your immediate team members. Your team members are derived based on the hierarchy type selected by your admin. If Manager Hierarchy is selected, your direct reports are identified by the Manager field on their individual User records.")
- [Distribute Account Manager Targets](https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_distribute.htm&release=264.0.0&type=5 "You can distribute target assignments by accounts and products. You can also distribute an overall target by time period, or a target assignment for a product or an account by time period.")