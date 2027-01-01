---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a6897a366fe6b1a03824d486b65b32e3d16151ac02e36cc0f2e5a19c84c4010
title: Enable Work Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_work_plans_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_work_plans_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 884e5a9fd522fd6b68bee604d465eb12e7e45dab1ad95fdb5c06fdd227397a9f
description: Before you customize its settings, enable your work plans.
products:
  - Field Service
release: "264"
---
# Enable Work Plans

Before you customize its settings, enable your work plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90078e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90078e69 ">To enable work plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90078e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter **Work Plans**, and then select **Generate Work Plans and Work Steps from templates and selection rules**.
2. Optionally, to configure the flow logic that changes the work step status, select **Manually update a work step’s status when flows are launched**. To automatically set a work step’s status to Complete or Failed when flows are launched, deselect this option.
3. In Object Manager, edit page layouts for work order and work order line item objects. Add Work Steps and Work Plans to the layout in Related Lists. Under Mobile & Lightning Actions, add Generate Work Plans, Add Work Plans, and Delete Work Plans so that these actions appear in the action menu.

#### See Also

- [Flows](https://help.salesforce.com/articleView?id=platform.flow.htm&type=5&language=en_US)