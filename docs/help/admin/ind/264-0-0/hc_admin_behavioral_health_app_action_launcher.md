---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdc1cbaeed3a6740107ae1969803ea02198415ef69c2d1a1af7235e52cc3ac2b
title: Configure an Action Launcher Deployment in the Behavioral Health App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_behavioral_health_app_action_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_behavioral_health_app_action_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fd28533508ef5d32f1440d1ff63a829c3ee84a22e231a169cfc6aeee82506bb
description: Add quick actions, flows, and Omniscripts to an Action Launcher in the Behavioral Health app. Then make the component available to users by adding it to a Lightning record page.
products:
  - Health
release: "264"
---
# Configure an Action Launcher Deployment in the Behavioral Health App

Add quick actions, flows, and Omniscripts to an Action Launcher in the Behavioral Health app. Then make the component available to users by adding it to a Lightning record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58146e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58146e66 ">To use the Behavioral Health app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58146e66 ">Health Cloud Behavioral Health App permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Action Launcher, and then click **Action Launcher**.
2. Click **New Deployment**, and then click **Next**.
3. Enter a label for your deployment. The API name is auto-updated.
4. Select both **Buttons, flows, links, and quick actions** and **Omniscripts**.
5. Click **Next**.
6. Select the Account object, and then click **Next**.
7. Select actions such as the AUDIT-C, GAD7, and PHQ9 Omniscripts. Click **Next**.
    
    To create or customize an assessment for an Action Launcher, see [Create an Assessment with Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.create_an_assessment_with_discovery_framework.htm&release=264.0.0&type=5 "Create an assessment form using the OmniScript designer in the OmniStudio app. The Assessment component shows assessments that you create using the Discovery Framework.").
8. Select frequently used actions to pin to the Action Launcher component. Click **Save**.
9. From the App Launcher, go to the Behavioral Health app and open an account record in Lightning App Builder.
10. In the Properties pane, in the Action Launcher Deployment field, add the deployment you configured.
11. Activate the deployment and save your changes.