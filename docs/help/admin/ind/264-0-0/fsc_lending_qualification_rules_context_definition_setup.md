---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4471940c690583bbaeaeb99f79f4b28adc3ad0d9b4fc3082d13c8a1fc0b5d7bf
title: Set Up Context Definition for Digital Origination for Lending Qualification Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_qualification_rules_context_definition_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_qualification_rules_context_definition_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd99c30a736ceb24bd57f9b9a8a09261259a4bde0e1977b446b799fe92c7397d
description: Simplify the sharing and consumption of business application data using Context Service. To run qualification rules, turn on context definition and configure it following the steps. This lets you use the qualification APIs and APEX Implementation.
products:
  - Financial Services
release: "264"
---
# Set Up Context Definition for Digital Origination for Lending Qualification Rules

Simplify the sharing and consumption of business application data using Context Service. To run qualification rules, turn on context definition and configure it following the steps. This lets you use the qualification APIs and APEX Implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d275323e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d275323e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d275323e69 ">
              <p style="margin-bottom:0;" dir="ltr">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d275323e69 ">To configure qualification rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d275323e69 ">
              <p>Product Catalog Management Designer permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Rule Engine Designer permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d275323e69 ">To run qualification rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d275323e69 ">Product Catalog Management Viewer permission set</td>

          </tr>
        </tbody>
      </table>

Before creating context definitions for digital lending, complete the steps to set up and learn more about [Context Services](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&language=en_US).

Context definition considerations:

- LendingProductDiscoveryContext context definition has three nodes at the parent level. There are no restrictions to the number of nodes you add at the parent level.

- You can’t add nodes to FileBasedApex in industriesdigitallending.

- Don’t add to or change the node structure of the Catalog. You can add attributes.

- You can add attribute or child nodes to the Account and User nodes.

- You can add new nodes to the additionalContextData.

1. [Turn on Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&language=en_US).
2. In Setup, in the Quick Find box, enter Context Service, and then select **Context Definitions**.
3. Click **New**.
4. Enter the context definition details:
    1. Enter a name.
    2. In Inherited From, select the standard definition that you want to extend.
    3. In Description, enter additional details about the context definition.
    4. Select the effective date range.
    5. In Time to Live, select how long you want the data that’s loaded in your context instance to live in the context service’s cache.
5. Click Next.
6. Configure a structure to define a relationship between the nodes. You can add child and sibling nodes.
7. Enter the node details:
    1. Enter a name.
    2. To add child nodes, click the child node icon.
    3. To add sibling nodes, click sibling node.
    4. Click the more icon, and select **Mark as Transposable** if you want to convert the node’s record to a field name.
    5. Click more icon, and select **Delete** to remove a node.
8. Click **Next**.
9. Add attributes for each node by choosing an input type, the data type, and values if you have a key-value pair.
10. Click Add Attributes and enter the attribute details.
11. Click **Next**.
12. Define the context tags that can be added at the node and attribute levels.
13. Specify the context tag details.
    1. Choose a node. In the Tags column, enter the tag name, such as Phones, and click Done.
    2. Similarly, choose an attribute. In the Tags column, enter the tag name, such as Color, to set color as an attribute, and click **Done**.
14. Save your changes.

#### See Also

- [_Salesforce Help_: Create Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&type=5&language=en_US)