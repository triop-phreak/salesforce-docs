---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f58d36816867455be877f2aad4c4c6cf54233cabfd24fc7fe79a4b76e56e9e9d
title: Copy Data Between Context Nodes in a Pricing Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_inter_node_data_copy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_inter_node_data_copy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5802b1b63bcfada530d1d33dc8bc886af0424034facba457bfc682ec2f7590a6
description: In a pricing procedure, add the Inter Node Data Copy element to copy numeric or text data from one context node to another. Copy data up and down the hierarchy, and use the copied data in formulas or to look up information from Decision Tables to streamline complex pricing calculations.
products:
  - Insurance
release: "264"
---
# Copy Data Between Context Nodes in a Pricing Procedure

In a pricing procedure, add the Inter Node Data Copy element to copy numeric or text data from one context node to another. Copy data up and down the hierarchy, and use the copied data in formulas or to look up information from Decision Tables to streamline complex pricing calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Digital Insurance Platform where Salesforce Pricing is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d182932e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182932e73 ">To add or update the Inter Node Data Copy Elements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182932e73 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

Before you begin, make note of these considerations for using the Inter Node Data Copy element in a pricing procedure.

- You can copy data from a source context node to one or more target nodes.
- You can copy data from only one source node and variable at a time. Make sure that the filter conditions match only one source node in the context.

1. From App Launcher, find and select **Pricing Procedures**.
2. Select a pricing procedure or create one.
3. Click ![plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-global/_corporate/images/flow_plus_icon.png) and add the Inter Node Data Copy element.
4. (Optional) In Group By, search for and select the fields that you want to group the source and target nodes by.
    
    When you group the nodes by one or more fields, the inter-node data copy applies only to the nodes that have identical values for the group-by fields. If you don’t specify group-by fields, the inter-node data copy applies to all the nodes in the context.
5. Add conditions to select a unique source node.
    1. Click **Add Condition**.
    2. Search for and select a variable.
    3. Select an operator.
    4. Enter a comparative value for the operator, if required.
    5. Similarly, add up to 4 more conditions.
6. In Source Variable, search for and select the source node variable whose value you want to copy to the target node.
7. In Target Variable, search for and select the target node variable to which the copied value must be assigned.
8. (Optional) Specify a Write Back condition to copy the value only target nodes that match the condition.
    1. Search for and select a variable that identifies the target node.
    2. Select an operator.
    3. Enter a comparative value for the operator, if required.
9. Save your procedure.
10. Click **Simulate** to test your procedure. Enter the input values for your products and click **Simulate** again.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

Consider a scenario where the price of the collision coverage for a car is based on its make and model. For example, a roadster that costs more to repair or replace after a collision has a more expensive coverage than a budget hatchback that is more economical to maintain. In a quote that has the products structured as shown in the image, to calculate the collision coverage, you need the make and model attributes from the parent Auto node along with the Collision node attributes to calculate the price.

![A product hierarchy diagram showing three levels of nodes. At the top is a root node labeled "Auto Silver (Root) (Level 1)". This connects down to a second-level node labeled "Auto (Neo Alpha) (Level 2)". The second-level node branches into three separate child nodes: "Collision", "Comprehensive", and "Driver".](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/e/example-product-hierarchy.png)

Using the Inter Node Data Copy element in your pricing procedure, you can copy the required data from the Auto node to the Collision node. Here’s how you can configure the element to copy the carmaker’s name to the collision node.

![Inter Node Data Copy element configuration example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/inter-node-data-copy-example.png)

The Group By field restricts the inter-node data copy to the nodes that have the same value for the AggregationKeyLevel2 field: the Auto node at Level 2 and its child nodes. From this set of nodes, the Where conditions select the node with Auto as the product name and Neo as the vehicle make as the source node.

The value of the source variable DYN\_INS\_MAKE is copied into a target variable called VehicleMake. The last where condition selects the node that has the product name Collision as the destination node for the target variable.

When you run the pricing procedure, the Inter Node Data Copy element copies the vehicle’s make to the Collision node. You can add a similar element to copy the model information to the Collision node.

After copying these details to the Collision node, use them to calculate the cost of the collision coverage. Pass the details as input to a Decision Table to look up a multiplication factor for price calculation. Alternatively, check for a particular make and model in a List Operation element and apply a factor in the price calculation formula.