---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46a17966fae37c99261a1ba23e8c8f1c1eb69f7a56e8830d9a64b1cafd7da7ae
title: Route Orchestration Work Items with Omni-Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_build_route_work_item_with_omnichannel.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_route_work_item_with_omnichannel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2081afbe65bce79f502ca20375bd5c2e62dd0fb53546a87d39d5bebccf9818fb
description: To use Omni-Channel routing in Service with orchestration work items, you must have at least one queue associated with the Orchestration Work Item. When you assign an interactive step to that queue, members of the queue receive notifications via the Omni-Channel widget based on your routing logic. Unless you disable default email notifications for work items, queue members also receive email notifications.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Route Orchestration Work Items with Omni-Channel

To use Omni-Channel routing in Service with orchestration work items, you must have at least one queue associated with the Orchestration Work Item. When you assign an interactive step to that queue, members of the queue receive notifications via the Omni-Channel widget based on your routing logic. Unless you disable default email notifications for work items, queue members also receive email notifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d229568e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229568e61 ">To open, edit, or create an orchestration in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229568e61 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229568e61 ">To complete assigned work and resume a paused orchestration</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229568e61 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

When you assign an interactive step to a group or queue, each group or queue member receives an email notification by default. The email notification contains a link to the record where one of the members can complete the assigned work.

When a queue associated with the Orchestration Work Item object is assigned to an interactive step, the work item owner is the queue.

1. [Set up Omni-Channel](https://help.salesforce.com/s/articleView?id=service.service_presence_intro.htm&language=en_US).
2. Associate a queue with the Orchestration Work Item object.
3. Assign an interactive step to a queue associated with the Orchestration Work Item object.

#### See Also

- [_Salesforce Help_: Route Work with Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_intro.htm&language=en_US)