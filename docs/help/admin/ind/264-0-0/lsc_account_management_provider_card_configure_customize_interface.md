---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 045cb7475067f0ae756a01bc3e29d85eeab4393e7283540078b483f5598a2730
title: Configure a Provider Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_management_provider_card_configure_customize_interface.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_provider_card_configure_customize_interface.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc83469a2ae34fc33437e245378861673eb8829fe2f3f84991b78c39a6204e55
description: To capture the record details that you want to show in the provider card, define the relationships between the account-related objects in an actionable relationship center (ARC) graph. Get started by using the Provider Card template, which includes a customizable graph with nodes related to commonly used objects. You can also create a graph from scratch.
products:
  - Life Sciences
release: "264"
---
# Configure a Provider Card

To capture the record details that you want to show in the provider card, define the relationships between the account-related objects in an actionable relationship center (ARC) graph. Get started by using the Provider Card template, which includes a customizable graph with nodes related to commonly used objects. You can also create a graph from scratch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117715e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117715e68 ">To configure a provider card:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117715e68 ">Life Science Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Actionable Relationship Center**.
2. Create an ARC graph.
    1. Click **New Relationship Graph**.
    2. Create a graph from scratch or apply the provider card template, and click **Create Graph**.
    3. In the properties pane, enter a label for the graph.
        
        The API name is automatically populated.
    4. For the graph type, select **Card View**.
        
        The Switch to Builder button appears.
    5. Add nodes to the graph as needed.
        
        You can add the same node object multiple times. To differentiate between them, customize their display labels in the graph's Display tab.
    6. For Record Retrieval Limit, enter the maximum number of records to fetch for a node.
        
        To understand how retrieval limits affect your graph, see [Nodes and Retrieval Limits in Provider Cards](https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_provider_card_nodes_retrieval_limits.htm&release=264.0.0&type=5 "Find out about how nodes and retrieval limits are used in the card interface.").
3. Configure the card interface.
    1. From the top left corner of the page, select **Switch To Card**.
    2. Create a section, and add a section header label.
    3. To display record details in the section, click **Add Element**.
        
        You can add more than one element to a section.
    4. To display the record details, select a pill group or a repeater.
        
        - Use a pill group to combine attributes from multiple data sources. You can configure a pill group only for nodes that have a record retrieval limit of 1.
        - Use a repeater to display multiple records that belong to the same node object. You can include a pill or a text block in a repeater.
4. Configure the card's visibility. See [Set the Visibility Conditions for Provider Card Component](https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_provider_card_customize_visibility_conditions.htm&release=264.0.0&type=5 "Configure the provider card by using visibility conditions for sections and elements. Show boolean records by configuring the visibility of text items and field items.")
    
    You can't configure visibility conditions for items in a repeater.
    
    1. To configure the visibility conditions for sections and elements, select the section or element, and go to the Visibility Conditions tab.
        
        The visibility conditions for pill group items are on the Properties tab.
    2. Click **Add Condition**.
    3. Select the node object and field that you want to display, and select an operator.
    4. Enter the condition logic.
5. Save your changes.

Next, you add the ARC Relationship Graph Lightning App Builder component to the record page of the object that you configure as your root node.