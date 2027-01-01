---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ef04efbeff5644cca439c66eba44a18f7c215d2ab496a8657696874041104f4
title: Create a Manage Standing Instructions Action for Retail Banking Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_a_manage_wealth_standing_instructions_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_manage_wealth_standing_instructions_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63bf80469f61a9ad4eccf00ff8f40fb4311ef2d754c8586a3146b206e8bb4914
description: Create an action launcher deployment that uses the service process template to give your users quick access to the Manage Standing Instructions Omniscript. If you have an existing action launcher deployment, add the Manage Standing Instructions Omniscript to it.
products:
  - Financial Services
release: "264"
---
# Create a Manage Standing Instructions Action for Retail Banking Service Process

Create an action launcher deployment that uses the service process template to give your users quick access to the Manage Standing Instructions Omniscript. If you have an existing action launcher deployment, add the Manage Standing Instructions Omniscript to it. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d271304e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d271304e38 ">To set up the Manage Standing Instructions service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d271304e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Action Launcher, and then select **Action Launcher**.
    
    If you can't see Action Launcher, contact your Salesforce admin to get the Industries Service Excellence permission set.
2. Edit a deployment, or click **New Deployment**.
3. Click **Next**.
4. Enter a label and an API name for the deployment.
5. In Guidance to Show, select **Omniscripts**.
6. Click **Next**.
7. Move **Account** from Available Objects to Selected Objects.
    
    The selected objects determine the objects where you can show the action.
8. Click **Next**.
9. In Select actions to add, select all actions.
10. Click **Next**.
11. In Select Frequently Used Actions, select Action API Name **/FSC/ManageStandingInstructions/Multi-Language** Omniscript.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note To see the Omniscript in the list, the Omniscript must be activated.
    
    If you created a unique Omniscript with a different name, select your customized Omniscript.
12. Save your changes.

#### See Also

- [Action Launcher](https://help.salesforce.com/s/articleView?id=ind.the_action_launcher_component.htm&type=5&language=en_US)