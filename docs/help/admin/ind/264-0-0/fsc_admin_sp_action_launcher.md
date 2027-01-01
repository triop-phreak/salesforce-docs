---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 565aea354c61fbeabad0ae3d71e6a5f2d726a2ec487f96d394fb6b93e90a7f99
title: Configure the Action Launcher for Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_action_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_action_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0b424dfe548bd0547dd32ed4794b13a0b297054098ca2bbe245f29320c4b170
description: Enable service representatives to find and launch service processes by using the Action Launcher component. Create a deployment that groups your service actions, and then add the Action Launcher to the Account record page.
products:
  - Financial Services
release: "264"
---
# Configure the Action Launcher for Service Processes

Enable service representatives to find and launch service processes by using the Action Launcher component. Create a deployment that groups your service actions, and then add the Action Launcher to the Account record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57598e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57598e75 ">To associate the Omniscripts for service processes with an Action Launcher
              deployment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57598e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Create an action launcher deployment.
    1. From Setup, in the Quick Find box, enter Action Launcher, and then select **Action Launcher**.
    2. Edit a deployment, or click **New Deployment**.
    3. Click **Next**.
    4. Enter a label and an API name for the deployment.
    5. In Guidance to Show, select **Omniscripts**.
    6. Click **Next**.
    7. Move Account from Available Objects to Selected Objects.
        
        The selected objects determine the objects where you can show the action.
    8. Click **Next**.
    9. In Select actions to add, select the specific Omniscript for your service process.
        
        See [Financial Service Processes Artifacts and Components](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_unified_ctlg_artfts_cmpnts.htm&release=264.0.0&type=5 "Learn about the artifacts and components required for setting up banking, wealth management, and insurance service processes. Know the exact API names for Omniscripts, flow orchestrators, and integration definitions necessary for installing the prebuilt service process templates in the Unified Catalog.") for the exact name of the Omniscript required for your service process.
    10. Click **Next**.
    11. Save your changes.
2. Add the action launcher to the account record page.
    1. In Setup, click **Object Manager**.
    2. In the Quick Find box, enter Account, and then select **Account**.
    3. Click **Lightning Record Pages**.
    4. Select your active account record page.
    5. Click **Edit**.
    6. From the Components tab, drag the Action Launcher component onto the page canvas.
    7. With the Action Launcher component selected, look at the Properties pane.
    8. In the Action Launcher Deployment field, search for and select the action launcher deployment that you created.
    9. Save and activate your changes.

The Action Launcher component now appears on the Account page. Service representatives can use the search bar within the component to find the required service process and open the process immediately. If you’re setting up card-related service processes, you can also add the action launcher component to the card record page.

#### See Also

- [_Salesforce Help:_ Action Launcher](https://help.salesforce.com/s/articleView?id=ind.the_action_launcher_component.htm&language=en_US)