---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 976c22fead833d839c2fec1f53253e61e39be0dbfa529c2e14c866937cb9696a
title: Create Object State Transitions for Order Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_create_object_state_transitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_create_object_state_transitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8309d5ee90fd1180cc4091ce008c605b4330cc17fcdd031662d7db464e00e72
description: Define valid status changes between states to control how an order moves through its lifecycle. For example, create a transition that moves an order from Draft to Activated.
products:
  - Revenue Cloud
release: "264"
---
# Create Object State Transitions for Order Lifecycle Management

Define valid status changes between states to control how an order moves through its lifecycle. For example, create a transition that moves an order from Draft to Activated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d206075e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206075e72 ">To create object state values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206075e72 ">
              <ul>
                <li>View on orders and object state definitions</li>

                <li>Create on object state transitions</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Specify the "from" and "to" states to establish authorized paths for order status changes.

1. From the App Launcher, find and select **Object State Definitions**.
2. Click the object state definition that requires transitions.
3. Click **Related**.
4. In the Object State Transitions section, click **New**.
5. Enter a name for the transition.
6. Select the "from" and "to" states for the transition.
7. Save your changes.
8. Repeat this step for each status transition that you want to add.