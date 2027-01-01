---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b62608f66b9907df097c82fec23b7e152534d5704a125554ecfa87fa0d0aa59f
title: Create a Relationship to a Field Definition or Entity Particle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custommetadatatypes_relationships_field_particle.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_relationships_field_particle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7a94ba6903533cd65d7cec841c21f275142cdb6db1a0aff554d50bfe4db5495
description: Create direct relationships to field definitions or entity particles.
products:
  - Salesforce Platform
release: "264"
---
# Create a Relationship to a Field Definition or Entity Particle

Create direct relationships to field definitions or entity particles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">You can create, edit, and delete custom metadata type records
                from installed packages in: <strong>Group</strong> and <strong>Professional</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36918e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36918e80 ">To create custom metadata relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36918e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the detail page of your custom metadata type, click **New** under Custom Fields.
2. For the field type, select **Metadata Relationship**.
3. Select **Entity Definition**.
    
    Entity definition represents the metadata of the standard or custom object that the field definition or entity particle are components of.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)
    
    Note Public custom metadata types can’t be related to protected custom metadata types.
4. From the detail page of your custom metadata type, create another custom field.
5. For the data type, select **Metadata Relationship**.
6. Select either:
    
    - **Field Definition**—A standard or custom field from the entity definition object.
    - **Entity Particle**—A compound value of a standard field or a geolocation field from the entity definition object.
7. On the detail page of the custom field, select a controlling field. The controlling field is the entity definition that controls the field definition or entity particle.
8. Create a record for storing the metadata relationship and select the field definitions or entity particles that you want to include in the record.

You can now query your custom metadata type or entity definition using Apex.

You can access the field in the CustomField object in the Metadata API. For example, if you create a field definition named SFA\_Field, you can access it when viewing CustomField details in a tool such as the [Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_force_schema.htm#cli_reference_force_schema).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_tip.png)

Tip To access relationship fields with Apex, you can use the `QualifiedApiName` field in the [EntityDefinition](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_entitydefinition.htm) tooling API object.