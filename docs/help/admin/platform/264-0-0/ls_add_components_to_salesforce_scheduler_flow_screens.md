---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cb8775d064495a50740f89e711f28c2fcad3906acb33db1807becc448382353
title: Add Components to Salesforce Scheduler Flow Screens
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_add_components_to_salesforce_scheduler_flow_screens.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_add_components_to_salesforce_scheduler_flow_screens.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fda68624bec21594594759fc26bb1f19bd13b1fb6464b2afaf465f5e2718d67c
description: Add components to flow screens to display additional information or to capture additional inputs. For example, add labels and logos for branding.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Add Components to Salesforce Scheduler Flow Screens

Add components to flow screens to display additional information or to capture additional inputs. For example, add labels and logos for branding.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63768e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63768e58 ">To modify flows:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63768e58 ">Manage Flow</td>
          </tr>
        </tbody>
      </table>

Salesforce Scheduler doesn't automatically store information captured from input components. You must store user inputs in flow variables and then save these values in Salesforce records using one of these ways:

- Use the Update Records flow element or the Create Records flow element.
- Include the values in the JSON content that’s passed to the Save Appointment action.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open a flow.
3. Open the screen to which you want to add components.
4. Drag the necessary components to the canvas, and then configure components.
5. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_example.png)

Example

To add images and information to the Select Service Resources screen of the Inbound New Appointment flow:

- From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
- Open the Inbound New Appointment flow.
- Open the Attendees screen.
- Drag the Display Text component to the canvas.
- Enter an API name for the component.
- Add the necessary images and information.
- Save your changes.