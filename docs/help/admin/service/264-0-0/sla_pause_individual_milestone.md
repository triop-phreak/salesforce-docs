---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87b7b596b6ad21412d45e0d7907ef616b021f2834fa8f746be9f8025d6b7a4f7
title: Pause Individual Milestone on Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sla_pause_individual_milestone.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sla_pause_individual_milestone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d01e591400d9af8d6bf669ea20c310ff60f51f9a225a8e311760cf1f66005778
description: Pause an SLA milestone on work orders, incidents, problems, and change requests when an action is out of the service rep’s control. The milestone timer stops when the milestone is paused, and the target date is reevaluated when the service rep unpauses it. This feature provides better visibility into delays and ensures accurate reporting. You can only pause active milestones.
products:
  - Service Cloud
release: "264"
---
# Pause Individual Milestone on Records

Pause an SLA milestone on work orders, incidents, problems, and change requests when an action is out of the service rep’s control. The milestone timer stops when the milestone is paused, and the target date is reevaluated when the service rep unpauses it. This feature provides better visibility into delays and ensures accurate reporting. You can only pause active milestones.

### Required Editions

| Required Editions |
| --- |
| Available in: Lightning Experience |
| Available in: **Unlimited**, and **Enterprise**, and **Performance** Editions with IT Service |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40303e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40303e81 ">To create or edit milestones:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40303e81 ">Manage Entitlements</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter and select **Entitlement Settings**.
2. Turn on **Pause milestones manually**.