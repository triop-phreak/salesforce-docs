---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f68f20749414f2b065ae365e4fdadb145597dd24cadddc28ca3a0390c74673f
title: "Example: Create a Contact Hierarchy for an Organization"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_example_usecase.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_example_usecase.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19547263e75ea119aca8fca73b67b7c7bea13ff4dfbd05b08a80ab4f7d94d34d
description: Explore a practical example of creating a contact hierarchy for Cumulus Corporation, including specific details on nodes and their relationships to model the complex organizational structure. Review the comprehensive instructions to implement the hierarchy by using the hierarchy builder, Data Loader, or API methods, ensuring flexibility for both manual management and high-volume data integrations.
products:
  - Financial Services
release: "264"
---
# Example: Create a Contact Hierarchy for an Organization

Explore a practical example of creating a contact hierarchy for Cumulus Corporation, including specific details on nodes and their relationships to model the complex organizational structure. Review the comprehensive instructions to implement the hierarchy by using the hierarchy builder, Data Loader, or API methods, ensuring flexibility for both manual management and high-volume data integrations.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d311235e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d311235e66 ">To create flexible hierarchies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d311235e66 ">Flexible Hierarchy Manager</td>

          </tr>
        </tbody>
      </table>

To create a contact hierarchy by using the [hierarchy builder](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_example_usecase.htm&release=264.0.0&type=5 "Create the contact hierarchy for Cumulus Corporation by using a hierarchy type in the hierarchy builder."), [APIs](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_example_usecase.htm&release=264.0.0&type=5 "To facilitate the rapid deployment of complex, large-scale structures, you can use any of the sOBJECT APIs to perform bulk uploads of hierarchy nodes and relationship definitions directly into the system’s dedicated data model."), or [Data Loader](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_example_usecase.htm&release=264.0.0&type=5 "Use Data Loader to bulk import or export hierarchy data. Use it to insert, update, delete, or export Flexible Hierarchy and related object records."), complete these prerequisites.

- Create the contact records for all the roles listed in the Cumulus Corporation's contact hierarchy example table.
- Make sure that your Flexible Hierarchy admin has created a hierarchy type that includes a node linked to the Contact object.
- Make sure that your Hierarchy Admin has created [these roles for the Flexible Hierarchy Node object.](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_roles.htm&language=en_US)
    - Executive Sponsor
    - Global Decision Maker
    - Risk Influencer
    - Policy Owner
    - EMEA Decision Maker
    - APAC Decision Maker
    - AMER Decision Maker

To better visualize this feature, review the Cumulus Corporation contact hierarchy example, which demonstrates the practical interaction between different node roles and their functional impacts.

![Contact Hierarchy Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/flexible_hierarchies/fsc_flexible_hierarchies_contact_hierarchy.png)

This table lists nodes, roles, and role impacts in the Cumulus Corporation's contact hierarchy. Create contact records in Salesforce for these nodes. When creating nodes in the contact hierarchy, use the source system identifier and source system names as listed in this table.

   
| Node Name | Role | Source System Identifier | Role Impact |
| --- | --- | --- | --- |
| Justus Pardo | Executive Sponsor | FH-Cumulus-001 | The root node that serves as the primary financial stakeholder and ultimate signatory for global credit facilities and treasury mandates. |
| Linda Rosenberg | Global Decision Maker | FH-Cumulus-002 | Serves as the primary operational authority for strategic execution and cross-regional coordination. |
| Erica Douglass | Risk Influencer | FH-Cumulus-003 | Serves as a critical advisory node responsible for identifying, assessing, and mitigating institutional risks that can affect global financial stability. |
| Matt Brienn | Policy Owner | FH-Cumulus-004 | Serves as the primary custodian of organizational standards and governance frameworks. |
| Phil Sagad | EMEA Decision Maker | FH-Cumulus-005 | Serves as the primary regional authority for the EMEA region. |
| Foua Khang | APAC Decision Maker | FH-Cumulus-006 | Serves as the primary regional authority for the APAC region. |
| April Guthman | AMER Decision Maker | FH-Cumulus-007 | Serves as the primary regional authority for the AMER region. |

## Create Contact Hierarchy by Using Hierarchy Builder

Create the contact hierarchy for Cumulus Corporation by using a hierarchy type in the hierarchy builder.

1. From the App Launcher, find and select **Flexible Hierarchies**, and then click **New**.
2. Enter the name as Cumulus Corporation Contact Hierarchy.
3. Select the hierarchy type that your admin has created to implement this contact hierarchy.
4. Search and select Contact as the root object.
5. Search and select Justus Pardo as the root object record.
6. Enter FH-Cumulus-001 as the source system identifier.
7. Enter CumulusSourceSystem as the source system name.
8. Select **IsActive**
9. Specify the start and end dates. This flexible hierarchy is applicable during this time frame.
10. Save the changes.
11. Add these nodes to the Cumulus Corporation Contact Hierarchy in the hierarchical sequence shown in the example diagram.
    
     
    | Node Record | Role |
    | --- | --- |
    | Linda Rosenberg | Global Decision Maker |
    | Erica Douglass | Risk Influencer |
    | Matt Brienn | Policy Owner |
    | Phil Sagad | EMEA Decision Maker |
    | Foua Khang | APAC Decision Maker |
    | April Guthman | AMER Decision Maker |
    
    1. Click the pencil icon on the top-right corner of the page.
    2. Click the plus icon.
    3. Select a node record.
    4. Select a corresponding role as listed in the example table.
    
    To ensure structural integrity, the Hierarchy Builder automatically validates the hierarchy every time a new node is added. This continuous verification prevents data inconsistencies and ensures that the hierarchy is valid.
12. To quit the edit mode, and to save the changes, click **Exit**.

## Create Contact Hierarchy with APIs

To facilitate the rapid deployment of complex, large-scale structures, you can use any of the sOBJECT APIs to perform bulk uploads of hierarchy nodes and relationship definitions directly into the system’s dedicated data model.

Consider Composite APIs to create Cumulus Corporation's contact hierarchy. This API helps you to run a series of REST API requests in a single call. For more information, see [Composite API](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_composite_post.htm).

1. To get the ID of the flexible hierarchy type that you plan to use to create the contact hierarchy:
    1. In the Developer Console, run this query: `SELECT DeveloperName, Id, MasterLabel FROM RelationshipGraphDefinition`
    2. From the list of hierarchy types, note the ID of the hierarchy type that you want to use.
2. To note all the node record IDs by using the record details page:
    1. From the App Launcher, find, and select **Contacts**.
    2. From the list of contacts, click a contact record that represents a node. For example, open the Justus Pardo's contact record.
    3. In your browser's address bar, locate the URL for the page.
    4. Identify the unique alphanumeric string that follows the object name in the URL path.
    5. For example, in this URL, the record ID is 003RM000003fG8yYAE.
        
        ```
        https://example.lightning.force.com/lightning/r/Contact/003RM000003fG8yYAE/view,
        ```
    6. Highlight the record ID and copy it to your clipboard.
    7. Repeat steps a and f to note the record IDs for all the nodes in the Cumulus Corporation Contact Hierarchy.
3. Alternatively, note the record IDs by running the query as shown in this example.
    
    ```
    Select id, Name from Contact where Name IN ('Justus', 'Pardo')
    ```
4. To create Cumulus Corporation Hierarchy, use the API endpoint and the request body as shown in this example.
    
    ```
    Endpoint: /services/data/v66.0/composite
    Request Body
    {
      "allOrNone": false,
      "compositeRequest": [
        {
          "method": "POST",
          "url": "/services/data/v66.0/sobjects/FlexibleHierarchy",
          "referenceId": "cumulushierarchy",
          "body": {
            "HierarchyTypeReferenceId": "06JSG0000004gqH2AQ",
            "Name": "Contact Hierarchy for Cumulus Corporation",
            "RootRecord": "003SG00000ViGLlYAN",
            "RootRecordObject": "Contact",
            "SourceSystemIdentifier": "FH-Cumulus-001",
            "SourceSystemName": "CummulusSourceSystem"
          }
        },
        {
          "method": "POST",
          "url": "/services/data/v66.0/sobjects/FlexibleHierarchyNode",
          "referenceId": "node1",
          "body": {
            "FlexibleHierarchyId": "@{cumulushierarchy.id}",
            "ReferenceRecord": "003SG00000VkAFRYA3",
            "ReferenceRecordObject": "Contact",
            "Role": "Executive Sponsor",
            "SourceSystemIdentifier": "FHN-Cumulus-001"
          }
        },
        {
          "method": "POST",
          "url": "/services/data/v66.0/sobjects/FlexibleHierarchyNode",
          "referenceId": "node2",
          "body": {
            "FlexibleHierarchyId": "@{cumulushierarchy.id}",
            "ReferenceRecord": "003SG00000VkAFRYA3",
            "ReferenceRecordObject": "Contact",
            "Role": "Global Decision Maker",
            "SourceSystemIdentifier": "FHN-Cumulus-002"
          }
        },
        {
          "method": "POST",
          "url": "/services/data/v66.0/sobjects/FlexibleHierarchyNode",
          "referenceId": "node3",
          "body": {
            "FlexibleHierarchyId": "@{cumulushierarchy.id}",
            "ReferenceRecord": "003SG00000VkAH3YAN",
            "ReferenceRecordObject": "Contact",
            "Role": "Risk Influencer",
            "SourceSystemIdentifier": "FHN-Cumulus-003"
          }
        },
        {
          "method": "POST",
          "url": "/services/data/v66.0/sobjects/FlexibleHierarchyNode",
          "referenceId": "node4",
          "body": {
            "FlexibleHierarchyId": "@{cumulushierarchy.id}",
            "ReferenceRecord": "003SG00000VkAAbYAN",
            "ReferenceRecordObject": "Contact",
            "Role": "Policy Owner",
            "SourceSystemIdentifier": "FHN-Cumulus-004"
          }
        },
        {
          "method": "POST",
          "url": "/services/data/v66.0/sobjects/FlexibleHierarchyNode",
          "referenceId": "node5",
          "body": {
            "FlexibleHierarchyId": "@{cumulushierarchy.id}",
            "ReferenceRecord": "003SG00000VkAKHYA3",
            "ReferenceRecordObject": "Contact",
            "Role": "EMEA Decision Maker",
            "SourceSystemIdentifier": "FHN-Cumulus-005"
          }
        },
        {
          "method": "POST",
          "url": "/services/data/v66.0/sobjects/FlexibleHierarchyNode",
          "referenceId": "node6",
          "body": {
            "FlexibleHierarchyId": "@{cumulushierarchy.id}",
            "ReferenceRecord": "003SG00000VkADqYAN",
            "ReferenceRecordObject": "Contact",
            "Role": "APAC Decision Maker",
            "SourceSystemIdentifier": "FHN-Cumulus-006"
          }
        },
        {
          "method": "POST",
          "url": "/services/data/v66.0/sobjects/FlexibleHierarchyNode",
          "referenceId": "node7",
          "body": {
            "FlexibleHierarchyId": "@{cumulushierarchy.id}",
            "ReferenceRecord": "003SG00000VkANVYA3",
            "ReferenceRecordObject": "Contact",
            "Role": "AMER Decision Maker",
            "SourceSystemIdentifier": "FHN-Cumulus-007"
          }
        },
        {
          "method": "POST",
          "url": "/services/data/v66.0/sobjects/FlexibleHierarchyNodeRela",
          "referenceId": "relation1",
          "body": {
            "FlexibleHierarchyId": "@{cumulushierarchy.id}",
            "PredecessorNodeId": "@{node1.id}",
            "SuccessorNodeId": "@{node2.id}",
            "SourceSystemIdentifier": "FHR-Cumulus-001",
            "SourceSystemName": null
          }
        },
        {
          "method": "POST",
          "url": "/services/data/v66.0/sobjects/FlexibleHierarchyNodeRela",
          "referenceId": "rela2",
          "body": {
            "FlexibleHierarchyId": "@{cumulushierarchy.id}",
            "PredecessorNodeId": "@{node1.id}",
            "SuccessorNodeId": "@{node3.id}",
            "SourceSystemIdentifier": "FHR-Cumulus-002",
            "SourceSystemName": null
          }
        },
        {
          "method": "POST",
          "url": "/services/data/v66.0/sobjects/FlexibleHierarchyNodeRela",
          "referenceId": "rela3",
          "body": {
            "FlexibleHierarchyId": "@{cumulushierarchy.id}",
            "PredecessorNodeId": "@{node1.id}",
            "SuccessorNodeId": "@{node4.id}",
            "SourceSystemIdentifier": "FHR-Cumulus-003",
            "SourceSystemName": null
          }
        },
        {
          "method": "POST",
          "url": "/services/data/v66.0/sobjects/FlexibleHierarchyNodeRela",
          "referenceId": "rela4",
          "body": {
            "FlexibleHierarchyId": "@{cumulushierarchy.id}",
            "PredecessorNodeId": "@{node2.id}",
            "SuccessorNodeId": "@{node5.id}",
            "SourceSystemIdentifier": "FHR-Cumulus-004",
            "SourceSystemName": null
          }
        },
        {
          "method": "POST",
          "url": "/services/data/v66.0/sobjects/FlexibleHierarchyNodeRela",
          "referenceId": "rela5",
          "body": {
            "FlexibleHierarchyId": "@{cumulushierarchy.id}",
            "PredecessorNodeId": "@{node2.id}",
            "SuccessorNodeId": "@{node6.id}",
            "SourceSystemIdentifier": "FHR-Cumulus-005",
            "SourceSystemName": null
          }
        },
        {
          "method": "POST",
          "url": "/services/data/v66.0/sobjects/FlexibleHierarchyNodeRela",
          "referenceId": "rela6",
          "body": {
            "FlexibleHierarchyId": "@{cumulushierarchy.id}",
            "PredecessorNodeId": "@{node2.id}",
            "SuccessorNodeId": "@{node7.id}",
            "SourceSystemIdentifier": "FHR-Cumulus-006",
            "SourceSystemName": null
          }
        },
          }
      ]
    }
    ```
5. Request your Flexible Hierarchy Admin to validate the hierarchy that you created earlier by using the [Flexible Hierarchies Bulk Validation](https://developer.salesforce.com/docs/atlas.en-us.260.0.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/connect_resources_flexible_hierarchy_bulk_validate.htm) endpoint. This example illustrates the bulk validate API endpoint.
    
    ```
    /services/data/v66.0/connect/flexible-hierarchies/actions/bulk-validate
    {"hierarchyIds": ["<cumulushierarchyId>"]}
    ```

## Create Contact Hierarchy by Using Data Loader

Use Data Loader to bulk import or export hierarchy data. Use it to insert, update, delete, or export Flexible Hierarchy and related object records.

When importing data, [Data Loader](https://developer.salesforce.com/tools/data-loader) reads, extracts, and loads data from comma-separated values (CSV) files or from a database connection. When exporting data, it outputs CSV files.

1. To get the ID of the flexible hierarchy type that you plan to use to create the contact hierarchy:
    1. In the Developer Console, run this query: `SELECT DeveloperName, Id, MasterLabel FROM RelationshipGraphDefinition`
    2. From the list of hierarchy types, note the ID of the hierarchy type that you want to use.
2. To note all the node record IDs by using the record details page:
    1. From the App Launcher, find, and select **Contacts**.
    2. From the list of contacts, click a contact record that represents a node. For example, open the Justus Pardo's contact record.
    3. In your browser's address bar, locate the URL for the page.
    4. Identify the unique alphanumeric string that follows the object name in the URL path.
    5. For example, in this URL, the record ID is 003RM000003fG8yYAE.
        
        ```
        https://example.lightning.force.com/lightning/r/Contact/003RM000003fG8yYAE/view,
        ```
    6. Highlight the record ID and copy it to your clipboard.
    7. Repeat steps a and f to note the record IDs for all the nodes in the Cumulus Corporation Contact Hierarchy.
3. Alternatively, note the record IDs by running the query as shown in this example.
    
    ```
    Select id, Name from Contact where Name IN ('Justus', 'Pardo')
    ```
4. Create a CSV file to create the contact hierarchy with the root node details. Specify the details in the CSV file as shown in this example. [Use the Data Loader](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/inserting_updating_or_deleting_data.htm) to upload the file by specifying the Operation as Insert, and Object as Flexible hierarchy.
    
    ![Example CSV file for hierarchy creation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/flexible_hierarchies/fsc_flexible_hierarchies_csv1.png)
5. After the successful insert operation, view the success file, and note the ID of the flexible hierarchy that was created.
6. Create a CSV file to create the nodes of the contact hierarchy. Specify the details in the CSV file as shown in this example. Specify the hierarchy ID that you copied from the previous step. [Use the Data Loader](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/inserting_updating_or_deleting_data.htm) to upload the file by specifying the Operation as Insert, and Object as Flexible hierarchy Node.
    
    ![Example CSV file for hierarchy node creation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/flexible_hierarchies/fsc_flexible_hierarchies_csv2.png)
7. After the successful insert operation, view the success file, and note the IDs of the flexible hierarchy nodes that were created.
8. Create a CSV file to create the node relations in the contact hierarchy. Specify the details in the CSV file as shown in this example. Specify the flexible hierarchy ID and flexible hierarchy node IDs that you copied from the previous steps. [Use the Data Loader](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/inserting_updating_or_deleting_data.htm) to upload the file by specifying the Operation as Insert, and Object as Flexible hierarchy Node Relation.
    
    ![Example CSV file for hierarchy node relation creation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/flexible_hierarchies/fsc_flexible_hierarchies_csv3.png)
9. Request your Flexible Hierarchy Admin to validate the hierarchy that you created earlier by using the [Flexible Hierarchies Bulk Validation](https://developer.salesforce.com/docs/atlas.en-us.260.0.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/connect_resources_flexible_hierarchy_bulk_validate.htm) endpoint. This example illustrates the bulk validate API endpoint.
    
    ```
    /services/data/v66.0/connect/flexible-hierarchies/actions/bulk-validate
    {"hierarchyIds": ["<cumulushierarchyId>"]}
    ```