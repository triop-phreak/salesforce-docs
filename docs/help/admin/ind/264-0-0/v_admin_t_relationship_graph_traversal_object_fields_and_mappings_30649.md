---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c27e37122895a40ff33f3cef4a2b04b68c531f7ced024c96a63e82a5c54c44b
title: Relationship Graph Traversal Object Fields and Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_relationship_graph_traversal_object_fields_and_mappings_30649.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_relationship_graph_traversal_object_fields_and_mappings_30649.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c250d484d8a896fc480d3f02a9c4d9d291e08beb9f3c66426df3243d9a3cc89
description: When you create a Relationship Graph traversal, you must map a few required traversal fields to relationship fields. For Party Relationship and Custom Junction objects, many more traversal field mappings are optional.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Relationship Graph Traversal Object Fields and Mappings

When you create a Relationship Graph traversal, you must map a few required traversal fields to relationship fields. For Party Relationship and Custom Junction objects, many more traversal field mappings are optional.

In these tables, a _relationship object_ is either a Party Relationship object or a Custom Junction object. The first table lists traversal fields. The second table lists options for referencing relationship object label fields. The third table shows examples of traversal-to-relationship field mappings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Relationship Graph Traversal Fields">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259201e45">
              <p style="margin-bottom:0;">Setting</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259201e51">
              <p style="margin-bottom:0;">One to Many</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259201e57">
              <p style="margin-bottom:0;">Many to Many</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259201e63">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Relationship Graph Traversal Name</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p style="margin-bottom:0;">The name of this Relationship Graph Traversal object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Source Object API Name</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p style="margin-bottom:0;">The object type for the primary role.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Target Object API Name</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p style="margin-bottom:0;">The object type for the secondary role.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Source Object Field</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Not present</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p style="margin-bottom:0;">The field in the relationship object that references the Id of the
                source object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Target Object Field</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p>One-to-many: The field in the target object that references the Id
                of the source object.</p>
              <p style="margin-bottom:0;">Many-to-many: The field in the
                relationship object that references the Id of the target
                object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Relationship Object</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Not present</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p style="margin-bottom:0;">The name of the Party Relationship or Custom Junction
                object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Relationship Type Field</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Not present</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Required for Party Model</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p style="margin-bottom:0;">The field in the Party Relationship object that references the Id of
                the Party Relationship Type object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Relationship Type Value</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Not present</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Required for Party Model</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p style="margin-bottom:0;">The Id of the Party Relationship Type object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Source Label</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p style="margin-bottom:0;">A label for the primary role. For a many-to-many relationship, the
                mouse-over text is this value or the Source Label Field value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Target Label</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p style="margin-bottom:0;">A label for the secondary role. For a many-to-many relationship, the
                mouse-over text is this value or the Source Label Field value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Source Label Field</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Not present</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p style="margin-bottom:0;">The field in the relationship object or Party Relationship Type that
                labels the primary role. To refer to Party Relationship or Party
                Relationship Type fields, see the next table.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Target Label Field</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Not present</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p style="margin-bottom:0;">The field in the relationship object or Party Relationship Type that
                labels the secondary role. To refer to Party Relationship and Party
                Relationship Type fields, see the next table.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Role Field</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Not present</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p style="margin-bottom:0;">The field in the relationship object that specifies the relationship
                role name.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Default Strength Value</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p style="margin-bottom:0;">The default strength if no Strength Field value exists.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Strength Field</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Not present</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p style="margin-bottom:0;">The field in the relationship object that specifies the relationship
                strength.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Influence Score Field</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Not present</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p style="margin-bottom:0;">The field in the relationship object that specifies the relationship
                influence level.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Start Date Field</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Required for Timeline graph, otherwise optional</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Required for Timeline graph, otherwise optional</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p>One-to-many: The field in the target object that specifies when the
                relationship started.</p>
              <p>You can reference a field in the source
                object using relationship notation. See Include Related Object Fields in a Relationship Graph.</p>
              <p style="margin-bottom:0;">Many-to-many: The field in the relationship object that
                specifies when the relationship started.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">End Date Field</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p>One-to-many: The field in the target object that specifies when the
                relationship ended.</p>
              <p id="v_admin_t_relationship_graph_traversal_object_fields_and_mappings_30649__uuid-970b736f-dad5-37f7-71be-5951e9af7416_para-idm263224652681390"><a name="v_admin_t_relationship_graph_traversal_object_fields_and_mappings_30649__uuid-970b736f-dad5-37f7-71be-5951e9af7416_para-idm263224652681390"><!-- --></a>You can reference a field in the source object using relationship
                notation. See Include Related Object Fields in a Relationship Graph.</p>
              <p style="margin-bottom:0;">Many-to-many: The field in the relationship object that
                specifies when the relationship ended.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Comment Field</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Not present</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p style="margin-bottom:0;">The field in the relationship object that stores
                comments.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e45 ">
              <p style="margin-bottom:0;">Field List</p>
            </td>

            <td data-label="One to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e51 ">
              <p style="margin-bottom:0;">Not present</p>
            </td>

            <td data-label="Many to Many" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e57 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e63 ">
              <p style="margin-bottom:0;">JSON code that lists other fields to fetch from the relationship
                object.</p>
            </td>

          </tr>
        </tbody>
      </table>

The following table shows options for referencing Party Relationship Type and Party Relationship fields in the Source Label Field and Target Label Field. The namespace is assumed to be `vlocity_ins`.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Relationship Graph Traversal Label Field Values">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259201e659">
              <p style="margin-bottom:0;">Referenced Field</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259201e665">
              <p style="margin-bottom:0;">Source Label Field or Target Label Field Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Referenced Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e659 ">
              <p style="margin-bottom:0;">Party Relationship Type, Source Role</p>
            </td>

            <td data-label="Source Label Field or Target Label Field Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e665 ">
              <p style="margin-bottom:0;">vlocity_ins__RelationshipTypeId__r.Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Referenced Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e659 ">
              <p style="margin-bottom:0;">Party Relationship Type, Target Role</p>
            </td>

            <td data-label="Source Label Field or Target Label Field Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e665 ">
              <p style="margin-bottom:0;">vlocity_ins__RelationshipTypeId__r.vlocity_ins__TargetRole__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Referenced Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e659 ">
              <p style="margin-bottom:0;">Party Relationship Type, Label String</p>
            </td>

            <td data-label="Source Label Field or Target Label Field Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e665 ">
              <p style="margin-bottom:0;">vlocity_ins__RelationshipTypeId__r.vlocity_ins__SourceString__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Referenced Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e659 ">
              <p style="margin-bottom:0;">Party Relationship, Primary Role</p>
            </td>

            <td data-label="Source Label Field or Target Label Field Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e665 ">
              <p style="margin-bottom:0;">vlocity_ins__PrimaryRole__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Referenced Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e659 ">
              <p style="margin-bottom:0;">Party Relationship, Target Role</p>
            </td>

            <td data-label="Source Label Field or Target Label Field Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e665 ">
              <p style="margin-bottom:0;">vlocity_ins__TargetRole__c</p>
            </td>

          </tr>
        </tbody>
      </table>

In the table below, for all custom objects and fields that have a namespace, you must include the namespace followed by two underscores as a prefix. For example, if the namespace is `vlocity_ins` and the object type is `PartyRelationship__c`, the fully qualified name is `vlocity_ins__PartyRelationship__c`. If the namespace is `acme` and the field name is `GroupId__c`, the fully qualified name is `acme__GroupId__c`.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Relationship Graph Traversal Field Mapping Examples">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259201e791">
              <p style="margin-bottom:0;">Setting</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259201e797">
              <p style="margin-bottom:0;">One-to-Many Example</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259201e803">
              <p style="margin-bottom:0;">Party Model Example</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259201e809">
              <p style="margin-bottom:0;">Custom Junction Example</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Relationship Graph Traversal Name</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">Account and Contact Traversal</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">Teacher Student Traversal</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">Interest Groups Traversal</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Source Object API Name</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">acme__Group__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Target Object API Name</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Source Object Field</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">SourcePartyId__r.vlocity_ins__PartyEntityId__c</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">acme__GroupId__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Target Object Field</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">AccountId</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">TargetPartyId__r.vlocity_ins__PartyEntityId__c</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">acme__MemberId__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Relationship Object</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">vlocity_ins__PartyRelationship__c</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">acme__GroupsAndMembers__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Relationship Type Field</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">vlocity_ins__RelationshipTypeId__c</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">—</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Relationship Type Value</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">a0v1U000000mtlZQAQ</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">—</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Source Label</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">(Source Label Field used instead)</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">(Source Label Field used instead)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Target Label</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">(Target Label Field used instead)</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">(Target Label Field used instead)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Source Label Field</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">vlocity_ins__PrimaryRole__c</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">acme__GroupLabel__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Target Label Field</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">vlocity_ins__TargetRole__c</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">acme__MemberLabel__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Role Field</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">(not used)</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">acme__MemberRole__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Default Strength Value</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">1</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">3</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">2</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Strength Field</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">vlocity_ins__Strength__c</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">acme__DedicationLevel__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Influence Score Field</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">vlocity_ins__InfluenceScore__c</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">acme__LeadershipLevel__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Start Date Field</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">CreatedDate</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">vlocity_ins__RelationshipStartDate__c</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">acme__JoinDate__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">End Date Field</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">vlocity_ins__RelationshipEndDate__c</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">acme__LeaveDate__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Comment Field</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">vlocity_ins__Comment__c</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">acme__Comments__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e791 ">
              <p style="margin-bottom:0;">Field List</p>
            </td>

            <td data-label="One-to-Many Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e797 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td data-label="Party Model Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e803 ">
              <p style="margin-bottom:0;">["vlocity_ins__IsActive__c", "vlocity_ins__Color__c"]</p>
            </td>

            <td data-label="Custom Junction Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d259201e809 ">
              <p style="margin-bottom:0;">["acme__IsActive__c", "acme__YearsInGroup__c"]</p>
            </td>

          </tr>
        </tbody>
      </table>