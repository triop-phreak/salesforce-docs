---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16f56b8adab5d38bd680b6bd626f6393823450d69c17fd961befc27fb15375f4
title: Create Hierarchy Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_create_hierarchy_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_create_hierarchy_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fc6396758762304f5537ef057596967eae0dcf1e8baeb23772a32c1eea460ab
description: A hierarchy type defines a structural schema for your data. Define this schema first, as it provides the framework to build a flexible hierarchy. Create a hierarchy type by specifying the nodes, and the relationships between these nodes.
products:
  - Financial Services
release: "264"
---
# Create Hierarchy Types

A hierarchy type defines a structural schema for your data. Define this schema first, as it provides the framework to build a flexible hierarchy. Create a hierarchy type by specifying the nodes, and the relationships between these nodes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d175944e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d175944e67 ">To create a hierarchy type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d175944e67 ">
              <p>Flexible Hierarchy Admin</p>
              <p>AND</p>
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View
                Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flexible Hierarchies, and select **Flexible Hierarchy Setup**.
2. Click **New**.
3. Select a graph template, and click **Create Graph**.
    - Default Templates: Included in your Salesforce org.
    - Custom Templates: Created by you.
    - Installed Templates: Created by a third party.
4. Enter the label, description, and the developer name.
    
    Review these [considerations](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_considerations.htm&language=en_US) when creating a hierarchy type.
5. To save the graph configuration as a custom template to use later, turn on Set as Template.
6. To create and configure nodes:
    1. In the Node Definitions section, click **New**.
    2. In the Properties tab, select an object. You can select any of these objects as nodes.
        
        Account, Branch Unit, Case, Contact, Financial Account, Financial Deal, Insurance Policy, Opportunity, PartyRelationshipGroup, Product2, and any custom object.
    3. To select the fields to be considered for this object, click the **Display** tab, and select the fields to show in both the Graph and Grid views.
        
        You can select up to 2 fields to show in the Graph view. You can select up to 25 fields to show in the Grid view.
    4. To configure an account node in a hierarchy to show all contacts, including direct and indirect contacts, select **Show Contacts in Graph View**.
        
        An account's contact network includes direct and indirect contacts. Direct contacts have a primary relationship with the account, while indirect contacts belong to other accounts but still influence the relationship. See [Flexible Hierarchies Overview](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_basics.htm&language=en_US).
7. To create node relationship definitions:
    
    Define relationships only for objects where a corresponding Junction object is available. For example, to define the relationship between the Account and Contact objects, the Account-to-Contact junction object is required.
    
    1. In the Node Relationship Definitions section, click **New**.
    2. Select a parent, and a child node object.
    3. Select a junction object.
    4. Select a parent lookup field.
    5. Select a child lookup field.
    6. Select a relationship name field.
8. [Configure summary rollup metrics according to your business requirements](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_rollup_metrics.htm&language=en_US).
9. Save the changes.