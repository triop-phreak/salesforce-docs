---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c32ccf5f56dd3092921260aea002f147c28d94e8c4ac7094ea41d7f0995bcc16
title: Visualize Vehicles and Stakeholders for a Loan or Lease
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_arc_fa_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_arc_fa_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4659c6b9ac3cd25dff4e6aa55ccef2c71443055f78e874e9a2ec38fe0b90e543
description: Show information about all parties and vehicles on a visual graph for a financial account. Configure an Actionable Relationship Center (ARC) Graph with information that’s relevant for service representatives, financial consultants, and sales managers looking at captive loans and leases.
products:
  - Automotive
release: "264"
---
# Visualize Vehicles and Stakeholders for a Loan or Lease

Show information about all parties and vehicles on a visual graph for a financial account. Configure an Actionable Relationship Center (ARC) Graph with information that’s relevant for service representatives, financial consultants, and sales managers looking at captive loans and leases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115898e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115898e63 ">To create an actionable relationship center graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115898e63 ">Access Actionable Relationship Center</td>

          </tr>
        </tbody>
      </table>

Enable Vehicle and Asset Finance to access the ARC templates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Here we show you how to create an ARC relationship graph with multiple related objects from Financial Account and display the graph on the Financial Account page. You can add other objects and fields as per your company’s requirements. For example, you can follow these steps to create a similar relationship graph and show information that’s derived from transactions, statements, and addresses.

1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center**.
2. Click **New Relationship Graph**.
3. On the Default Templates tab, select **Financial Account Relationships**, and click **Create Graph**.
    
    This is a template purposefully designed to display vehicles and stakeholders related to a Financial Account record in the Finance Console for Automotive app. You can create a graph from scratch or from other templates if required.
4. Configure the graph properties:
    
    1. Enter a label, for example, Vehicles and Parties for a Financial Account, and a unique developer name.
        
        When you add the ARC Relationship Graph component to a record page, the label displays in the list of available graphs.
    2. Click the root node on the graph and complete the root node fields on the Properties tab:
    
    - Object: **Financial Account**
    - Node Configuration: **Use As Default**
5. To add child nodes to the relationship graph, click the plus icon below the root node.
6. Configure the child object:
    
    1. Complete the child node fields on the Properties tab:
    
    - Object: **Account**
    - Relationship Type: **Many-to-Many**
    - Junction Object: **Financial Account Party**
    - Parent Node Lookup Field: **Financial Account**
    - Object Lookup Field: **Account**
7. To add another child node to the relationship graph, click the plus icon below the root node.
8. Configure the child object:
    
    1. Complete the child node fields on the Properties tab:
    
    - Object: **Party Financial Asset**
    - Relationship Type: **Many-to-Many**
    - Junction Object: **Financial Account Party Financial Asset**
    - Parent Node Lookup Field: **Financial Account**
    - Object Lookup Field: **Party Financial Asset**
9. Configure the child object for the node you created in Step 6:
    
    1. Complete the child node fields on the Properties tab:
    
    - Object: **Financial Account Party**
    - Relationship Type: **One-to-Many**
    - Parent Node Lookup Field: **Account**
10. Configure the child object for the node you created in Step 7:
    
    1. Complete the child node fields on the Properties tab:
    
    - Object: **Financial Account Party Financial Asset**
    - Relationship Type: **One-to-Many**
    - Parent Node Lookup Field: **Party Financial Asset**
11. Save your changes.
    
    You can customize the graph further by renaming the nodes and adding actions at each ode level, such as new call, new task, and more.

Add the ARC Relationship Graph component to the Financial Account page layout and assign the page layout to the Finance Console for Automotive app.