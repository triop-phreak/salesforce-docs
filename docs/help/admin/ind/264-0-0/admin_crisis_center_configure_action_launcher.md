---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8354499de66b95c7bfdf4690d9590132f68f6555dcbfbf524892ad3dfd98c81
title: Configure an Action Launcher Deployment in Crisis Support Center Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_crisis_center_configure_action_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_configure_action_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eda45243a2481cf3f742634e874c29c2b65ff1e0079beeecc2091c414a7e9aaf
description: Add quick actions, flows, and Omniscripts to an Action Launcher in the Crisis Support Center Management app. Then, make the component available to users by adding it to a Lightning record page.
products:
  - Health
release: "264"
---
# Configure an Action Launcher Deployment in Crisis Support Center Management

Add quick actions, flows, and Omniscripts to an Action Launcher in the Crisis Support Center Management app. Then, make the component available to users by adding it to a Lightning record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84813e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84813e66 ">To use the Crisis Support Center Management app </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84813e66 ">Manage Crisis Support Center Management App</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Action Launcher, and then click **Deployments**.
2. Click **New Deployment**, and then click **Next**.
3. Enter a label for your deployment. The API name is auto-updated.
4. Select whether you want to add Buttons, flows, links. and quick actions, Omniscripts, or Components. You can select any or all of them. Click **Next**.
5. To show the actions in the Crisis Support Center Management app, select Case as the object, and click **Next**.
6. From the list of available actions, screen flows or Omniscripts, choose items that appear in the Action Launcher search results. Click **Next**.
7. Select frequently used actions to pin to the Action Launcher component.
8. Save your changes.
9. From the App Launcher, go to the Crisis Support Center Management app and open a case record in Lightning App Builder.
10. If the Action Launcher component is not already placed on the page, drag this component from the component list to the page.
11. In the Properties pane, in the Action Launcher Deployment field, select the deployment you configured.
12. Save your changes.

#### See Also

- [_Salesforce Help_: Create an Action Launcher Deployment](https://help.salesforce.com/s/articleView?id=ind.create_an_action_launcher_deployment.htm&type=5&language=en_US)