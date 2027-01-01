---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 177bcb33a95e049e1f35678646ae20e8670dbdb19bc76de35664d65c2ba4e35f
title: Setup and Configuration of Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c609a71b1187307b0b0056b90d32de6ba53e3b3e75a9008d4f111c31ab49d9a1
description: Assign user permissions and object permissions, set the Tab visibility, define picklist values for the role field, and configure sharing settings. Create hierarchy types and customize record pages to view hierarchies.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of Flexible Hierarchies

Assign user permissions and object permissions, set the Tab visibility, define picklist values for the role field, and configure sharing settings. Create hierarchy types and customize record pages to view hierarchies.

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
    </table>

- **[Assign User Permissions for Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_assign_permissions.htm&release=264.0.0&type=5)**  
    Review the supported permissions for Flexible Hierarchies. Then learn how your product handles permissions and how to assign them.
- **[Set Tab Visibility and Assign Object Permissions for Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_assign_object_permissions.htm&release=264.0.0&type=5)**  
    To make sure that Flexible Hierarchies are available to your users in App Launcher, set the Tab visibility. To manage hierarchy types and hierarchies, assign object permissions for the Flexible Hierarchy, Flexible Hierarchy Node, and Flexible Hierarchy Node Relation objects.
- **[Configure Sharing Settings for Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_sharing_settings.htm&release=264.0.0&type=5)**  
    Your organization-wide default sharing settings give you a baseline level of access for each object and help you to extend that level of access to your users.
- **[Configure Roles to Create Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_roles.htm&release=264.0.0&type=5)**  
    A role signifies the specific functionality of a node within the hierarchy. Add the picklist values for the Role field on the Flexible Hierarchy Node object.
- **[Create Hierarchy Types](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_create_hierarchy_types.htm&release=264.0.0&type=5)**  
    A hierarchy type defines a structural schema for your data. Define this schema first, as it provides the framework to build a flexible hierarchy. Create a hierarchy type by specifying the nodes, and the relationships between these nodes.
- **[Turn On Rule-Based Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_turn_on_rule_based_hierarchies.htm&release=264.0.0&type=5)**  
    Turn on rule-based hierarchies so that Salesforce can automatically create and update flexible hierarchies from configured rules instead of building each hierarchy manually.
- **[Configure Rules to Build and Maintain Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_rules.htm&release=264.0.0&type=5)**  
    Define how Salesforce selects and organizes records in a flexible hierarchy based on object field values. Reuse the rules to create and update hierarchies as your data changes.
- **[Update Rule-Based Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_sync_rule_based_hierarchies.htm&release=264.0.0&type=5)**  
    A rule-based hierarchy's nodes and relationships aren't manually editable. To keep the hierarchy current with changes in your source data, re-run its rules by syncing the hierarchy.
- **[Use Schedule-Triggered Flows to Keep Rule-Based Flexible Hierarchies in Sync](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_schedule_sync_flows.htm&release=264.0.0&type=5)**  
    Schedule the Check Flexible Hierarchy Sync Status and Re-Run Out-of-Sync Flexible Hierarchies flows to keep rule-based flexible hierarchies current without manually checking their sync status. The first flow identifies rule-based flexible hierarchies and updates their sync status. The second flow identifies out-of-sync hierarchies and reruns their rules.
- **[Customize Record Pages to View Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_customize_record_pages.htm&release=264.0.0&type=5)**  
    To show flexible hierarchies by using the Graph view or the Grid view, add the prebuilt component to a record page.
- **[Set Hierarchy Status to Draft](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_update_status.htm&release=264.0.0&type=5)**  
    To prevent your users from viewing incomplete or work-in-progress hierarchies, as a hierarchy admin, you can set the hierarchy's status to Draft.
- **[Validate Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_validate.htm&release=264.0.0&type=5)**  
    If a hierarchy is valid, it indicates that the structure has passed all integrity checks and is ready for production use. The valid status controls visibility and data integrity as the hierarchy evolves. To enable viewing and subsequent updates to a hierarchy, validate it.
- **[Review Hierarchy Validation Errors and Download the Error Report](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_download_error_report.htm&release=264.0.0&type=5)**  
    Review validation errors for your flexible hierarchies to ensure your data is accurate and complete. Inspect the Flexible Hierarchy Validation Job Run and Job Run Item records to view specific failures and affected hierarchies. Download a detailed error report to get a comprehensive view of validation errors.