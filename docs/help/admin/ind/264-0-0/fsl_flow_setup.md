---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb11e9235f1fb8edfae859163cbe29946d38ace8ac7e658c198069ff5f58c9d4
title: Connect Flows to the Field Service Mobile App for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsl_flow_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsl_flow_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b56d245aa06e355b9490ec511d8cba670156fa107d648ce364d60f3c0c8d19c4
description: Create app extensions that connect flows to the Field Service Mobile App for Health Cloud.
products:
  - Health
release: "264"
---
# Connect Flows to the Field Service Mobile App for Health Cloud

Create app extensions that connect flows to the Field Service Mobile App for Health Cloud.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30592e66">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30592e66 ">To update Field Service Mobile Settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30592e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

After you install the Health Cloud Package Extension for Field Service, create app extensions that connect the installed flows to the Field Service Mobile App for Health Cloud. Connecting these flows allows your mobile users to perform common tasks from the mobile app.

1. In Setup, in the Quick Find box, enter Field Service Mobile Settings, then select **Field Service Mobile Settings**.
2. Click ![Dropdown button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/actions_button.png) next to Field Service Mobile Settings, then click **Show Details**.
3. Under **App Extensions**, click **New**.
4. Enter a label for your app extension, for example, Close Care Plan Tasks. This label is what your users see in the app.
5. For **Type**, select **Flow**.
6. Enter a name that expresses the purpose of the flow, for example, Close Care Plan Tasks.
7. For **Launch Value**, enter the API name of the flow, for example, CloseCarePlanTasks.
8. For Scoped to Object Types, which controls where users can find and activate the flow, enter the API name of the object. If you want to scope the flow to multiple objects, separate the object names with a comma and no space. For example, if you enter Account,Contact, users can activate the flow from the detail page of an account or contact. To create an unscoped flow action so that users can activate the flow from multiple screens, leave this field blank.
9. Save your work.
10. Create an app extension for each of the flows installed with the Health Cloud Package Extension for Field Service.