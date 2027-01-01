---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19b41b80dd2af62c8936f8e864fc22d1aca6a9dc772b0e7277a6a5a6347ea55a
title: Create Sharing Rules for Financial Assistance Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_user_sharing_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_user_sharing_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92dcba3ff52faed5471e6f003dad92e92b13dc1be8f191c02257d34ac0c220af
description: A user sharing rule is a special type of criteria-based sharing rule that you use to grant record access to the users. For each rule, you assign access permissions to a specific set of users.
products:
  - Life Sciences
release: "264"
---
# Create Sharing Rules for Financial Assistance Program

A user sharing rule is a special type of criteria-based sharing rule that you use to grant record access to the users. For each rule, you assign access permissions to a specific set of users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d143975e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d143975e66 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143975e66 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

To use Financial Assistance Program, create record sharing rules with these access levels:

Sharing Settings for Financial Assistance Program  
| Sharing Rule | Access Level |
| --- | --- |
| Assessment Question | Read Only |
| Benefit Type | Read Only |
| Care Program | Read Only |
| Care Program Enrollee Product | Read Only |
| Care Program Product | Read Only |
| Coverage Benefit | Read/Write |
| Coverage Benefit Item | Read Only |
| Medication | Read Only |
| Member Plan | Read Only |
| Omni Data Transformation | Read Only |
| Omni Process | Read Only |
| Omni Process Assessment Question Version | Read Only |
| Omni UI Card | Read Only |
| Program | Read Only |
| Purchaser Plan | Read Only |
| Service Catalog Request | Read Only |

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select it.
2. Under Sharing Rules, go to the sharing rule, for example Care Program Sharing Rules, and then click **New**.
3. Enter a label and description for the rule.
4. Select **Based on Record Owner** as the rule type.
5. To determine the records to be shared, select the record owner role and user.
6. Select the users with whom the records must be shared.
7. Select the access level for the users. For Example:
    
    Read Only
8. Save your changes.