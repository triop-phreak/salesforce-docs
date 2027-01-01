---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 145bab9cfb615f89f0a3a79fc600f83519e6beceae69294ab450431a7af4c397
title: Create Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_create_hierarchies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_create_hierarchies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed875c5360bb6835d48c26920e09cd7e9e4a386204aa645358f10d9b495460a1
description: As a hierarchy manager, you can create flexible hierarchies for specific data by using hierarchy types. Your hierarchy admin must first create the necessary hierarchy types before you can create these flexible hierarchies.
products:
  - Financial Services
release: "264"
---
# Create Flexible Hierarchies

As a hierarchy manager, you can create flexible hierarchies for specific data by using hierarchy types. Your hierarchy admin must first create the necessary hierarchy types before you can create these flexible hierarchies.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d228746e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d228746e68 ">To create flexible hierarchies without rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d228746e68 ">
              <p>Manage Flexible Hierarchies</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Flexible Hierarchies</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d228746e68 ">To create rule-based flexible hierarchies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d228746e68 ">
              <p>Manage Rule-Based Flexible Hierarchies</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Flexible Hierarchies</p>
            </td>

          </tr>
        </tbody>
      </table>

Create flexible hierarchies manually, from configured rules, by using Data Loader, or by using an API. Before you proceed, [review these best practices](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_change_mgmt_scenarios.htm&language=en_US).

The Flexible Hierarchy Admin and Flexible Hierarchy Manager permission sets include the View Flexible Hierarchies, Manage Flexible Hierarchies, and Manage Rule-Based Flexible Hierarchies permissions. To create hierarchies without rules, you need the Manage Flexible Hierarchies and View Flexible Hierarchies permissions. To create hierarchies with rules, you need the Manage Rule-Based Flexible Hierarchies and View Flexible Hierarchies permissions. For details, see [Assign User Permissions for Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_assign_permissions.htm&release=264.0.0&type=5 "Review the supported permissions for Flexible Hierarchies. Then learn how your product handles permissions and how to assign them.").

## Create Flexible Hierarchies Without Rules

Create a hierarchy manually from a hierarchy type, and add each node in the hierarchy builder.

1. From the App Launcher, find and select **Flexible Hierarchies**, and then click **New**.
2. Select **Create Without Rules**, and click **Next**.
3. Enter a name.
4. Select a hierarchy type.
5. Select a root object.
6. To specify a starting point for the hierarchy, select a root object record.
7. Enter the source system name and source system identifier.
    
    The name and the identifier of the root record in an external system, such as a banking system.
8. Select **IsActive**
9. Specify the start and end dates. This flexible hierarchy is applicable during this time frame.
10. Save the changes.
    
    When you save, the system automatically performs these actions to prepare your hierarchy:
    
    - Creates the master flexible hierarchy record.
    - Generates the first flexible hierarchy node based on your selected root record. If you provided a role, for example, Global Headquarters or CEO Office, that value maps directly to the node.
    - Validates the hierarchy. If the root record is valid, the hierarchy status changes to valid.
11. To add nodes to the hierarchy created:
    
    1. Click the pencil icon on the top-right corner of the page.
    2. Click the plus icon.
    3. Select a role. Make sure that your Hierarchy Admin has created roles for your business requirements.
        
        It signifies the specific role of a node within the hierarchy. For example, when building a corporate structure, you can categorize child nodes based on ownership depth, such as Wholly Owned Subsidiary, Majority-Owned Subsidiary, or Affiliate to accurately represent the legal standing of each entity relative to the root node.
    4. Select a node record.
    5. To add all the nodes to your hierarchy, repeat steps b to d.
    6. To quit the edit mode, and to save the changes, click **Exit**.
    
    To ensure structural integrity, the hierarchy builder automatically validates the hierarchy every time a new node is added. This continuous verification prevents data inconsistencies and makes sure that the hierarchy is valid.

## Create Flexible Hierarchies with Rules

Create one or more flexible hierarchies from eligible root records. Salesforce applies the active rules configured for the selected hierarchy type and validates the generated hierarchies.

Turn on rule-based flexible hierarchies, and [configure and activate rules for the hierarchy type](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_rules.htm&release=264.0.0&type=5 "Define how Salesforce selects and organizes records in a flexible hierarchy based on object field values. Reuse the rules to create and update hierarchies as your data changes.").

Each selected root record creates a separate hierarchy. Root records that already have a hierarchy of the selected hierarchy type aren't available for selection.

1. From the App Launcher, find and select **Flexible Hierarchies**, and then click **New**.
2. Select **Create With Rules**, and click **Next**.
    
    To return to the hierarchy configuration selection, click **Previous**. The wizard retains your selection.
3. Select a hierarchy type.
    
    The list contains hierarchy types that have configured rules.
4. Select the root record object.
5. In **Root Records**, select one or more records, and click **Add Root Records**.
    
    Search to narrow the record list. Records that already have a hierarchy of the selected hierarchy type aren't available. To remove a selected record, click the close icon on its chip.
6. In the **Hierarchies** section, review and update the generated name for each hierarchy.
    
    Salesforce generates one hierarchy for each root record. A name is required for every hierarchy.
7. Optionally, select **Select Start Date** and **Select End Date**.
    
    The start date must be on or before the end date.
8. To create the hierarchies as active, select **Is Active**.
9. Click **Create**.
    
    Salesforce queues hierarchy creation and validation. The Flexible Hierarchies list refreshes, and an in-app notification reports whether the hierarchies were created and validated or whether any records require attention.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Because Salesforce generates a rule-based hierarchy's nodes and relationships from rules, you can't add, edit, or remove nodes in the hierarchy builder. To reflect changes in your source data, sync the hierarchy with its rules.

## Create Hierarchies by Using Data Loader

To facilitate the rapid deployment of complex, large-scale structures, you can use Data Loader to perform bulk uploads of hierarchy nodes and relationship definitions directly into the system’s dedicated data model.

1. Use [Data Loader](https://developer.salesforce.com/tools/data-loader) for the bulk import or export of Salesforce data. Use it to insert, update, delete, or export Salesforce records.
    
    By default, the status of the hierarchy created is set to Draft.
2. Request your Flexible Hierarchy Admin to [validate the created hierarchy](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_validate.htm&language=en_US).

## Create Hierarchies by Using APIs

To facilitate the rapid deployment of complex, large-scale structures, you can use any of the sObject APIs, such as Composite APIs, Apex, or the Bulk API 2.0 to perform bulk uploads of hierarchy nodes and relationship definitions directly into the system’s dedicated data model.

1. Use any [sObject APIs](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_working_with_records.htm) to create a flexible hierarchy.
2. Request your Flexible Hierarchy Admin to [validate the created hierarchy](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_validate.htm&language=en_US).