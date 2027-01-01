---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 269bf2a71d71eebb5165eefc9966c4ef86116c4c87bd3f61aca3f4f953f6f222
title: Run the Actionable Event Orchestration by Using Connect API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_run_actionable_event_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_run_actionable_event_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0625bb05ce3203804b222212ad70e2b38f2aee8901483f69716e41cc3f47e625
description: Use the /connect/orchestration/inbound-events Connect API to determine collection plan segments by using the actionable event orchestration you created earlier.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Run the Actionable Event Orchestration by Using Connect API

Use the /connect/orchestration/inbound-events Connect API to determine collection plan segments by using the actionable event orchestration you created earlier.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8562e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8562e68 ">To run an actionable event orchestration using the Connect API:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8562e68 ">Actionable Event Orchestration Runtime</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Decision Tables, and then select **Decision Tables**.
2. Click **Filter and Match Actionable Event Orchestrations**.
3. Click **Refresh**.
4. Run the endpoint /services/data/v62.0/connect/orchestration/inbound-events and specify the parameters.
    
    `{ "sourceSystemIdentifier": "CollectionAEOId", "type": "CollectionEvent", "subtype": "CollectionPlanEvent", "eventData": "{"CollectionPlan":[{"id":"1EuZ6000000CaRqKAK","businessObjectType":"CollectionPlan"}]}" }`
    
    1. For sourceSystemIdentifier, specify the name of the actionable event orchestration.
    2. For type, enter the event type that you created earlier.
    3. For subtype, enter the event subtype that you created earlier.
    4. For eventData, enter the ID of the Collection Plan object.
    5. For businessObjectType, enter Collection Plan.