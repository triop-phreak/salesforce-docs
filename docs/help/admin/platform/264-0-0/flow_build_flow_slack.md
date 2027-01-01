---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e15ab277b565fed945093f68daf3128712d3547fd5d6225ca1d5d56366e5bb37
title: Create a Screen Flow to Run in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_flow_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_flow_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 893c0208946bc99f5c557194be9d68b3167b8220d01519808222d40f772f25e5
description: Create a screen flow to run in Slack using supported flow screen components and text input variables.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Screen Flow to Run in Slack

Create a screen flow to run in Slack using supported flow screen components and text input variables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d136959e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136959e62 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136959e62 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

We recommend that you create and test flows in a sandbox before deploying them in production.

1. Create a screen flow and add a Screen element to it.
2. Click **Save**.
3. In the Save the flow dialog box, fill in the fields, and then click **Advanced**.
4. Select **Make Available in Slack** and save the flow.
    
    The Screen element window displays only the screen components that can run in Slack.
5. Build your flow.
    
    Flows in Slack don’t support field-level validation for screen components.
6. If you want the flow to be passed input when it’s run, add text variables that are available for input.
    
    Flows in Slack support only text variables as input parameters.
7. Save and test your flow.
8. Activate the flow.

#### See Also

- [Enable Salesforce for Slack Integrations](https://help.salesforce.com/s/articleView?id=slack.slack_apps_enable.htm&language=en_US)
- [_Salesforce Admins_: How Admins Can Connect Salesforce and Slack](https://admin.salesforce.com/blog/2021/how-admins-can-connect-salesforce-and-slack)