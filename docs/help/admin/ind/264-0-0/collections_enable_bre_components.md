---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe7c0d8c79fcea0221a2b4326413011b57f1522a34b31e80187a3b57e5c9089a
title: Enable Business Rules Engine Components for Collections and Recovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_enable_bre_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_enable_bre_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 317ed6002f59330741212d2b7a2e574703ff85e18c4c5fc463983397831a4ee1
description: Enable the Business Rules Engine components to allow users to access and configure context definitions, expression sets, and lookup tables, which helps you to determine the segments for collection plans.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable Business Rules Engine Components for Collections and Recovery

Enable the Business Rules Engine components to allow users to access and configure context definitions, expression sets, and lookup tables, which helps you to determine the segments for collection plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11547e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11547e68 ">To turn on Context Definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11547e68 ">Context Service Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11547e68 ">To turn on Industries Cloud Common Decision Tables Access:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11547e68 ">Rule Engine Designer permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11547e68 ">To turn on Actionable Event Orchestration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11547e68 ">Actionable Event Orchestration Designer permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Context Service Settings, and then turn on Context Definitions.
2. From Setup, in the Quick Find box, enter Business Rules Engine Settings, and then turn on Industries Cloud Common Decision Tables Access.
3. From Setup, in the Quick Find box, enter Actionable Event Orchestration Settings, and then turn on Actionable Event Orchestration.