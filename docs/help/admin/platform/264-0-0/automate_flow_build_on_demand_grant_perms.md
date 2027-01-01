---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2afe409977dabbdb3fee5eb6fe41f7acd906a971ea1758a4903d2a2c7c1474d
title: Give Users Access to Trigger On-Demand Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_on_demand_grant_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_on_demand_grant_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c3888cf052a521214d10f15226b63023f0eb4e34a0e9624c16a4cdc1393f891
description: Before triggering on-demand flows, give the triggering user access to the flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Give Users Access to Trigger On-Demand Flows

Before triggering on-demand flows, give the triggering user access to the flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d97580e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97580e61 ">To grant user access to flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97580e61 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

Learn more about on-demand flows in [On-Demand Flows](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_on_demand.htm&release=264.0.0&type=5 "Trigger on-demand flows by using external REST API calls. For example, create an automation to send an SMS message after a user signs up for a membership or clicks a button on your site.")

Open the flows list view.

- From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
- From the Automation app, select the **Flows** tab.

1. Click the actions menu dropdown for your on-demand flow and select **Edit Access**.
    
    The Edit Access button is only available for active flows.
2. Move the profile of the triggering user to the Enabled Profiles list.
3. Click **Save**.