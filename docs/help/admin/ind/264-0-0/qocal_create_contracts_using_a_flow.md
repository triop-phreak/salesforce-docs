---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96b1f04b970d4924d8cbb198db1c591ea5ade6c1ffece530711bb9c1408106f9
title: Automate Contract Creation from Quotes and Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_create_contracts_using_a_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_create_contracts_using_a_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db7a56dd3934911c4e6ba018553e2d61ff10d0fc24570cfbdc67a63bc960a68c
description: Use flows to automatically create contracts from a quote or an order. Create a flow that invokes the Create Contracts from Quote flow action when Revenue Cloud quotes are changed to Accepted status. You can also add more conditions or customize the flow to perform other actions. Create contracts from orders by using a similar flow.
products:
  - Revenue Cloud
release: "264"
---
# Automate Contract Creation from Quotes and Orders

Use flows to automatically create contracts from a quote or an order. Create a flow that invokes the Create Contracts from Quote flow action when Revenue Cloud quotes are changed to Accepted status. You can also add more conditions or customize the flow to perform other actions. Create contracts from orders by using a similar flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d229082e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229082e72 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229082e72 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Start from Scratch** and click **Next**.
4. Select **Record-Triggered Flow** and click **Create**.
5. Select **Quote** or **Order** as the object.
6. Select **A record is updated** for the trigger configuration.
7. In the Set Entry Conditions section, specify these values.
    - Condition Requirements: All Conditions Are Met (AND)
    - Field: Status
    - Operator: Equals
    - Value: Accepted
8. Save your changes, and name your flow.
9. Click ![Click + to add an element.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/add_component_button.jpg), search for and select **Action**.
10. In New Action, filter by Category, and select **Revenue Cloud**.
11. Click the Action search option and select **Create Contract**.
12. Add the Label and Source ID from the previous action, either Quote or Order object ({!$Record\_\_Prior.Id}).
13. Save your changes.

After you complete the flow setup, add the Contract field to the Quote Details Page and the Order Details Page layouts to help users to view the linked contract record.

#### See Also

- [Automate Asset Creation from Orders by Using Flows](https://help.salesforce.com/s/articleView?id=ind.qocal_automate_creation_and_update_of_assets.htm&type=5&language=en_US)