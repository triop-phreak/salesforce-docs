---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23aca4d5b9f413628e12fcb4e880cf356cd0d2492d2aec599eb82790e63f3e03
title: Create a Set Up Required Minimum Distribution Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_required_minimum_distribution_create_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_create_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e45d8b4363cbf8b00bd35d6a94004fd261e5ba800e32b893abc3600ffd7dcb9
description: Create an Action Launcher deployment that uses the service process template to give your users quick access to the Set Up Required Minimum Distribution Omniscript. If you already have an action launcher deployment, add the Set Up Required Minimum Distribution Omniscript to it.
products:
  - Financial Services
release: "264"
---
# Create a Set Up Required Minimum Distribution Action

Create an Action Launcher deployment that uses the service process template to give your users quick access to the Set Up Required Minimum Distribution Omniscript. If you already have an action launcher deployment, add the Set Up Required Minimum Distribution Omniscript to it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d221254e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d221254e57 ">To associate the Omniscripts for service processes with an Action Launcher
              deployment:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d221254e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Action Launcher, and then click **Action Launcher**.
    
    If you can't see Action Launcher, contact your Salesforce admin to get the Industries Service Excellence permission set.
2. Edit a deployment, or click **New Deployment**.
3. Click **Next**.
4. Enter a label and an API name for the deployment.
5. In Guidance to Show, select **Omniscripts**.
6. Click **Next**.
7. Move **Account** from Available Objects to Selected Objects.
    
    The selected objects determine the objects where you can show the action.
8. Click **Next**.
9. In Select actions to add, select the **/FSCWlth/SetupRequiredMinimumDistribution/Multi-Language** action.
10. Click **Next**.
11. In Select Frequently Used Actions, select the Action API Name **/FSC/SetupRequiredMinimumDistribution/Multi-Language** Omniscript.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note To see the Omniscript in the list, activate the Omniscript.
    
    If you created a unique Omniscript with a different name, select your customized Omniscript.
12. Save your changes.

#### See Also

- [Action Launcher](https://help.salesforce.com/s/articleView?id=ind.the_action_launcher_component.htm&language=en_US)