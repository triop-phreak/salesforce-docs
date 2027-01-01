---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc8470d10f97aa04f714e71386051f69dd33453f23759ba4e7fd370422b74332
title: Track Product Catalog Changes with Projects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_track_product_catalog_changes_with_projects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_track_product_catalog_changes_with_projects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16a934f8d4fc63bd9b88285cdfa50de53544fcc9b086b1005fc0ef09f4c1790f
description: EPC Projects track all the changes to entities in your product catalog. You can use projects as a history for change management.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Track Product Catalog Changes with Projects

EPC Projects track all the changes to entities in your product catalog. You can use projects as a history for change management.

Before You Begin

The Projects feature must be enabled and configured. See [Enable and Set Up Projects for Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_enable_and_set_up_projects_for_vlocity_product_designer.htm&type=5&language=en_US).

You can have as many projects as you want. Multiple projects can be active at the same time, but only one project is the default. When entities are created, modified, or deleted, that change is saved to the default project.

A project is a record type called a _work set_. The project tracks all work done to any catalog object, such as creating products, modifying promotions, creating picklists, etc. For a complete list of the entities tracked in a project, see [Tracked Entities in EPC Projects](https://help.salesforce.com/s/articleView?id=ind.comms_tracked_entities_in_epc_projects.htm&release=264.0.0&type=5 "EPC Projects track changes to selected entities in your product catalog so that you can manage changes. You can't modify which entities are tracked in EPC Projects.").

This feature is available only for the Vlocity Product Designer.

In Spring '20 and later, you can use IDX Workbench to migrate the changes in an EPC Project to other orgs. When configuring IDX Workbench, you can specify an EPC Project object in your Source org instead of configuring a project in IDX Workbench. You can use IDX Workbench to export Projects in **Released** status in Fall '20 and **Deployed** status in Spring '20.

1. From the Vlocity Product Designer, click the icon for the app navigation button, and select **Projects**.
2. In the Projects tab, click **New**.
3. In the New Project: Work Set page, enter the following information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d364813e103">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d364813e109">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e103 ">
                  <p style="margin-bottom:0;">Project Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e109 ">
                  <p style="margin-bottom:0;">Enter a unique name for a project.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e103 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e109 ">
                  <p style="margin-bottom:0;">Indicate that the project is active and in use. By default, active projects are shown in the query results.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e103 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e109 ">
                  <p style="margin-bottom:0;">Enter a description of a project.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    The following fields are set automatically.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    These values can differ from the values of the Salesforce system fields (Created By, Created Date, Last Modified By, and Last Modified Date) if the Project record is moved to another Salesforce org.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d364813e186">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d364813e192">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e186 ">
                  <p style="margin-bottom:0;">Project Owner</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e192 ">
                  <p style="margin-bottom:0;">Select the user who owns a project. A project has only one owner. Only the owner can modify a project, delete a project, or set it as the default project.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e186 ">
                  <p style="margin-bottom:0;">Creator</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e192 ">
                  <p style="margin-bottom:0;">The full name of the person who created a project. This field is automatically set.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e186 ">
                  <p style="margin-bottom:0;">Last Modifier</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e192 ">
                  <p style="margin-bottom:0;">The full name of the person to modify a project most recently. This field is automatically set.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e186 ">
                  <p style="margin-bottom:0;">Global Key</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e192 ">
                  <p style="margin-bottom:0;">A unique system ID for a project. This field is automatically set.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e186 ">
                  <p style="margin-bottom:0;">Original Created Date</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e192 ">
                  <p style="margin-bottom:0;">The date and time when a project is created. This field is automatically set.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e186 ">
                  <p style="margin-bottom:0;">Last Modified Date</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d364813e192 ">
                  <p style="margin-bottom:0;">The date and time when a project was most recently updated. This field is automatically set.</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Click **Save**.
    
    The new project is saved, and a new page for the project opens.
5. To set the project as the default, click (![A square with an arrow in the corner for the Set As Default icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc__projects__set_default_icon.png)).
    
    All changes are automatically saved in the default project.
    
    ![The Project screen with the click ​Set as Default​ button highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_projects_set_default_proddesign.png)

A new project is saved and available to track product catalog changes. If set as the default, the new project saves all future changes.

The Items list for a project shows information for each change:

- The type of item that changed, such as Product, Picklist, or Attribute.
- The name of the changed item that either you set when creating the item or that the system automatically sets.
- The version of the item as set in its **Version Label** field. This column is blank if the item has no version set.
- The action taken on the item: **Add**, **Delete**, or **Change**. The action can be **No Change** if the parent item, such as a product, hasn’t changed but a child item has changed, such as a modified child product item.
    
    If an item undergoes more than one action, the Action column shows only one action of the highest precedent, according to the following order. For example, if a Region attribute is added and then deleted, the Project Items list shows Delete as the action for that attribute item.

See Also:

- [EPC Project Management](https://help.salesforce.com/s/articleView?id=ind.comms_epc_project_management.htm&language=en_US)
- [Tracked Entities in EPC Projects](https://help.salesforce.com/s/articleView?id=ind.comms_tracked_entities_in_epc_projects.htm&language=en_US)

- **[Tracked Entities in EPC Projects](https://help.salesforce.com/s/articleView?id=ind.comms_tracked_entities_in_epc_projects.htm&release=264.0.0&type=5)**  
    EPC Projects track changes to selected entities in your product catalog so that you can manage changes. You can't modify which entities are tracked in EPC Projects.
- **[EPC Project Management](https://help.salesforce.com/s/articleView?id=ind.comms_epc_project_management.htm&release=264.0.0&type=5)**  
    You can manage the lifecycle status of EPC Projects, move changes among EPC Projects, review the changes in a Project, remove changes from a Project, change Project owners, and remove projects.