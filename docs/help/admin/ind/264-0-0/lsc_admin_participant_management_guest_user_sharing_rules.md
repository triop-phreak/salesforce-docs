---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ec0dc3507f0f3e5ef8b672247dd755eb2bee76e0a9b3e3dea9ab1a6d6bed5c9
title: Create Guest Users Sharing Rules in Participant Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_guest_user_sharing_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_guest_user_sharing_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23d11a656c6eb06acfeb30da1ca55526647adf9d1f6de0fdaabd82daf51e00c0
description: A guest user sharing rule is a special type of criteria-based sharing rule that you use to grant record access to unauthenticated guest users. Guest user sharing rules can grant only Read-Only access.
products:
  - Life Sciences
release: "264"
---
# Create Guest Users Sharing Rules in Participant Management

A guest user sharing rule is a special type of criteria-based sharing rule that you use to grant record access to unauthenticated guest users. Guest user sharing rules can grant only Read-Only access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d258266e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d258266e66 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d258266e66 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find Sharing Settings and select it.
2. Create a new sharing rule.
    1. In the Sharing Rules related list, go to Omni Data Transformation Sharing Rules, and then click **New**.
    2. In the Omni Transformation Sharing Rules Setup page, under Step 1: Rule Name, enter a label and description.
    3. In Step 2: Select your rule type, select the **Based on criteria** option.
    4. In Step 3: Select which records to be shared, select Field as **Active**, operator as **Equals**, and Value as **True**.
    5. In Step 4: Select the guest users to share with, and select the site where you want these changes to apply.
    6. Save your changes.
3. Similarly, create sharing rules for Omni Process and Omni UI Card.
4. Create sharing rules for Research Study, Research Study Searchable Field, Care Program Site, and Location.
    
    Follow the above steps. However, for the Step 3, select the criteria based on what you want the guest user to access or see. For example, if you want the guest user to see the name of the research study, then select Field as **Name**, Operator as **Contains**, and Value as **Novel Antiviral Drug ZYX-789**.
5. Save your changes.