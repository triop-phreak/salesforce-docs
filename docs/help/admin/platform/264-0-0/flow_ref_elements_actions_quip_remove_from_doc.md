---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b0b30560e2db42676d69d1c2759830d1eced4c6b7feaed6545624d0f2ca21f8
title: Remove Members from Quip Document Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_quip_remove_from_doc.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_quip_remove_from_doc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d82fd4d5365f923d28be6784deaaa2e5458cbefb7443daf3b8a9911c25d2384
description: Remove users' access to a Quip document.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Remove Members from Quip Document Action

Remove users' access to a Quip document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.anywhere_use.htm&amp;language=en_US" target="_blank">View supported editions for Quip.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action field, enter Quip, and select **Remove Members from Quip Document**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d255682e73">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d255682e75">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d255682e73 "><strong class="uicontrol">Document URL</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d255682e75 ">URL of the document that you want to remove members from.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d255682e73 "><strong class="uicontrol">Remove Members by Email Address</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d255682e75 ">
              <p>A list of user emails separated by commas to remove from the document. Valid values are:</p>
              <ul>
                <li><kbd>person1@quip.com, person2@quip.com, person3@quip.com</kbd></li>
                <li><kbd>person1@quip.com</kbd></li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

## Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **Document ID** | ID of the document |
| **Document Link** | URL of the document |
| **Document Title** | Title of the document |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example A service manager previously added Tier 3 service reps and sales reps to a Case Swarm document to solve a customer case. Now that the case is closed, the service manager wants to remove user access to the document to preserve its integrity. You can create a flow that uses the Remove Members from Quip Document core action to remove Tier 3 reps and sales reps from the document.

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")