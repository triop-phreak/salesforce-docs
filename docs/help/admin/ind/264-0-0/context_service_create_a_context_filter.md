---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f62378eac261ca9be48eb2927354607c0982eaffcd27056ea3f87e43d2aea594
title: Create a Context Filter with Custom Filter Logic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/context_service_create_a_context_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.context_service_create_a_context_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8523197d9ff202295c9a330c75934194094adb8684bae1b4964a39d429461a9
description: Filter and sort your contextual data with Context Filters. Build a context filter that combines conditions with a custom expression. Define your conditions, switch the filter to custom logic, and enter an expression that references each condition by its row number.
products:
  - Manufacturing
release: "264"
---
# Create a Context Filter with Custom Filter Logic

Filter and sort your contextual data with Context Filters. Build a context filter that combines conditions with a custom expression. Define your conditions, switch the filter to custom logic, and enter an expression that references each condition by its row number.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6000e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6000e76 ">To create context filters:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6000e76 ">Context Service Admin</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Context Definitions**.
2. On the Custom Definitions tab, select the context definition that you want to add a filter to.
3. Click the **Filters** tab.
4. To create a context filter, click **New Filter**.
5. Enter the Filter Name, API Name, and Description.
    
    Document the intent of a complex expression in the filter's Description field so that others understand the logic.
6. In the Conditions section, define conditions for nodes.
    1. Click **Add Node** and select a node from the list of available nodes.
        
        You can add multiple nodes and the logical condition between nodes is always AND.
    2. To add a condition for the node, click **Add Condition**.
        
        You can add up to five conditions across nodes. The row number for each condition appears automatically on the left.
    3. Select the **Attribute** and **Operator**, and enter a Value.
    4. To set the logical condition for attributes within a node, select the operator at the node level. It can be AND, OR, or Custom Logic.
    5. (Optional) To define custom filter logic between attributes, select **Custom Logic** and in the Filter Logic field, enter an expression for the node. The expression must reference condition row numbers and combine them with AND, OR, and parentheses. For example, 1 AND (2 OR 3) means condition 1 must be true, and either condition 2 or condition 3 must be true.
    6. (Optional) To sort the data, in the Sort Order section, select a **Node**, **Attribute**, and **Sort Order**, and if needed enter a Limit value. You can add up to two sort orders for the definition.
7. Save your changes.

![Context Filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/context_service/images/context_service_filters.png)

The filter is saved and the context definition data is hydrated based on the applied filters.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/images/icon_example.png)

Example

   
| Goal | Conditions | Expression | Meaning |
| --- | --- | --- | --- |
| Simple AND | Row 1: Status = Active; Row 2: Amount > 1,000 | 1 AND 2 | Status is Active and Amount is greater than 1,000. |
| Simple OR | Row 1: Tier = Gold; Row 2: Tier = Platinum | 1 OR 2 | Tier is Gold or Platinum. |
| Nested logic | Row 1: Status = Active; Row 2: Amount > 1,000; Row 3: Tier = Platinum | 1 AND (2 OR 3) | Status is Active, and either Amount is greater than 1,000 or Tier is Platinum. |
| Grouped on both sides | Row 1: Region = West; Row 2: Region = East; Row 3: Revenue > 100,000; Row 4: Account Type = Enterprise | (1 OR 2) AND (3 OR 4) | Region is West or East, and either Revenue is greater than 100,000 or Account Type is Enterprise. |