---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59737aa751beca417dedc75e96452c55c8c5b3dd889d5de81461e5f8aae1abd1
title: Configure Rules to Build and Maintain Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_configure_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5901e99a182ebcbbec5e0a7bc356ceb0b34cfabd98aae6f5cd45caf0c7cadda5
description: Define how Salesforce selects and organizes records in a flexible hierarchy based on object field values. Reuse the rules to create and update hierarchies as your data changes.
products:
  - Financial Services
release: "264"
---
# Configure Rules to Build and Maintain Flexible Hierarchies

Define how Salesforce selects and organizes records in a flexible hierarchy based on object field values. Reuse the rules to create and update hierarchies as your data changes.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d366513e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d366513e68 ">To configure rules for flexible hierarchies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d366513e68 ">
              <p>Manage Rule-Based Flexible Hierarchies</p>
              <p>AND</p>
              <p>Configure Flexible Hierarchies</p>
              <p>AND</p>
              <p>View Flexible Hierarchies</p>
              <p>AND</p>
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and
                Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Turn on rule-based hierarchies in Flexible Hierarchy Settings. Create a hierarchy type and define its nodes before you configure rules. [Add the roles that you want to assign to nodes](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_roles.htm&release=264.0.0&type=5 "A role signifies the specific functionality of a node within the hierarchy. Add the picklist values for the Role field on the Flexible Hierarchy Node object.") as picklist values on the Flexible Hierarchy Node object.

The rules identify records from their field values and define how Salesforce relates the records in generated hierarchies. A hierarchy type supports one active ruleset.

The Configure Flexible Hierarchies permission lets you configure rules. To create rule-based hierarchies from these rules and to sync them, you need the Manage Rule-Based Flexible Hierarchies permission.

1. From Setup, in the Quick Find box, enter Flexible Hierarchies, and select **Flexible Hierarchy Setup**.
2. Create a hierarchy type or open an existing hierarchy type.
3. Define the nodes and the fields that Salesforce shows for each node.
    
    For example, add an account node with the Annual Revenue field and an opportunity node with the Amount field.
4. Define the relationships that connect the nodes.
    
    Define a relationship between two objects before you configure a many-to-many relationship rule for those objects.
5. Open the **Hierarchy Rules** tab.
6. Select a node, and configure its object and role.
    
    The properties panel shows the settings for the selected node. Roles describe the purpose of records in the hierarchy, such as Manufacturer or Dealership. The **Role** picklist shows only the values that you added to the Flexible Hierarchy Node object.
7. Configure how the node relates to its parent node.
    - For a many-to-many relationship, select a relationship that you defined for the two objects. Salesforce uses its junction object, parent lookup, child lookup, and relationship name fields.
    - For a one-to-many relationship, select the lookup field that connects the child object to the parent object. If the child object has multiple lookups to the parent object, select the lookup that represents this hierarchy relationship.
8. Add filters that identify the records to include for the node.
    
    For example, include contacts whose department is Sales or opportunities whose amount is greater than 30,000.
9. To combine multiple filters, enter filter logic that references each filter number, such as 1 AND 2 or 1 OR 2.
10. Repeat the node, relationship, and filter configuration for each branch of the hierarchy.
11. Save and activate the ruleset.
    
    Activating a ruleset deactivates the currently active ruleset for the hierarchy type.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_example.png)

Example

To model a manufacturer network, first add Manufacturer and Dealership as picklist values on the Flexible Hierarchy Node object's Role field. Then configure an account as the root node with the Manufacturer role. Add related account nodes with the Dealership role, contacts whose Department is Sales, and opportunities whose amount is greater than 30,000. Salesforce applies the rules when it creates or updates hierarchies for eligible manufacturer accounts.

From the App Launcher, find and select **Flexible Hierarchies**. Click **New**, and select **Create With Rules** to create rule-based hierarchies for eligible root records.