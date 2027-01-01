---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08ee042e9c37b7bd6ce7ee3c8063de5485a64c1a17667919dd0e39f0d5c1999e
title: Customize the Action Launcher in the Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_contact_center_customize_the_action_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_customize_the_action_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75801a1d5300d780de2b0691fe60c36e01ee5285d455a25b7c208d62a33abe54
description: Create your own quick actions and configure them in the Contact Center Action Launcher component. For example, if the contact center agent frequently gets requests to add patient medications, create a deployment from the Action Launcher in Setup.
products:
  - Health
release: "264"
---
# Customize the Action Launcher in the Contact Center

Create your own quick actions and configure them in the Contact Center Action Launcher component. For example, if the contact center agent frequently gets requests to add patient medications, create a deployment from the Action Launcher in Setup.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d194804e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194804e66 ">To use the Contact Center for Health Cloud </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194804e66 ">Contact Center for Health Cloud permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Action Launcher, and then click **Deployments**.
2. Click **New Deployment**, and then click **Next**.
3. Enter a label. The API name is auto-updated.
4. Select whether you want to add Buttons, flows, links, and quick actions, Omniscripts, or Components. You can select any or all of them. Click **Next**.
5. Select the object for which you want to show the actions. For the Contact Center, select Account as the object, and then click **Next**.
6. From the list of available actions, screen flows or Omniscripts, choose items that appear in the Action Launcher search results. Click **Next**.
7. Select frequently used actions to pin to the Action Launcher.
    
    ![A new deployment consisting of quick actions like New Task, Add Patient Medication, Clinical Assessment Flow, Create a Case, and Program Enrollment.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/contact_center_new_deployment.png)
8. Save your changes.
9. From the App Launcher, go to the Contact Center and open the person account’s record page in Lightning App Builder.
10. If the Action Launcher component is not already placed on the page, drag this component from the component list to the page.
11. In the Properties pane, in Action Launcher Deployment, select the deployment you configured.
    
    ![A new deployment called Contact Center Actions added to Action Launcher Deployment in Lightning App Builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/action_launcher_deployment_contact_center.png)
12. Save your changes.

#### See Also

- [Create an Action Launcher Deployment](https://help.salesforce.com/s/articleView?id=ind.create_an_action_launcher_deployment.htm&type=5&language=en_US)