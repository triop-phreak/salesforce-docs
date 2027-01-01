---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a6f9f32a678f6c559f3764c0730c3ea2cb0eeea4749be2a5a6bcd2726c901a8
title: Create an Initiate Automated Customer Account Transfer Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_acat_create_initiate_acat_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_create_initiate_acat_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 606c361d65aa62b0151d00a4ab307b50e2b5ff857a5391e3b83bfa0298f0b5a0
description: Create an Action Launcher deployment that uses the service process template to give your users quick access to the Initiate Automated Customer Account Transfer Omniscript. If you already have an Action Launcher deployment, add the Initiate Automated Customer Account Transfer Omniscript to it.
products:
  - Financial Services
release: "264"
---
# Create an Initiate Automated Customer Account Transfer Action

Create an Action Launcher deployment that uses the service process template to give your users quick access to the Initiate Automated Customer Account Transfer Omniscript. If you already have an Action Launcher deployment, add the Initiate Automated Customer Account Transfer Omniscript to it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d247758e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d247758e71 ">To associate the Omniscripts for service processes with an Action Launcher
              deployment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d247758e71 ">Customize Application</td>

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
9. In Select actions to add, select the **/FSCWlth/AutomatedCustomerAccountTransfer/Multi-Language** action.
10. Click **Next**.
11. In Select Frequently Used Actions, select the Action API Name **/FSCWlth/AutomatedCustomerAccountTransfer/Multi-Language** Omniscript.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note To see the Omniscript in the list, activate the Omniscript.
    
    If you created a unique Omniscript with a different name, select your customized Omniscript.
12. Save your changes.

#### See Also

- [Action Launcher](https://help.salesforce.com/s/articleView?id=ind.the_action_launcher_component.htm&language=en_US)