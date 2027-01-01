---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0ba7fb78cdbee0473444332a168ee90881bb84496ac67b7abedb2b514845ad0
title: Custom Junction Object Field Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_custom_junction_object_field_mapping_30080.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_custom_junction_object_field_mapping_30080.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea508661ecb416230f90570918eb4a9fd467a473560506f758913ea0144e10ec
description: A Custom Junction object is a customer-specific custom object that defines a many-to-many relationship between two other objects. To use a Custom Junction object in a Relationship Graph, you must map its fields to the fields of a Relationship Graph Traversal object. You can include any additional fields that you need.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Custom Junction Object Field Mapping

A Custom Junction object is a customer-specific custom object that defines a many-to-many relationship between two other objects. To use a Custom Junction object in a Relationship Graph, you must map its fields to the fields of a Relationship Graph Traversal object. You can include any additional fields that you need.

The following table lists the Relationship Graph Traversal fields to which a Custom Junction object must or can map. The example Custom Junction object is for generic group membership in which members can belong to multiple groups.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Mappings of Relationship Graph Traversal and Custom Junction
                    Fields">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d380648e42">
              <p style="margin-bottom:0;">Relationship Graph Traversal Field</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d380648e48">
              <p style="margin-bottom:0;">Required in Custom Junction Object?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d380648e54">
              <p style="margin-bottom:0;">Description</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d380648e60">
              <p style="margin-bottom:0;">Example Custom Junction Object Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Relationship Graph Traversal Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e42 ">
              <p style="margin-bottom:0;">Relationship Object</p>
            </td>

            <td data-label="Required in Custom Junction Object?" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e48 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e54 ">
              <p style="margin-bottom:0;">The name of the Custom Junction object type.</p>
            </td>

            <td data-label="Example Custom Junction Object Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e60 ">
              <p style="margin-bottom:0;">GroupsAndMembers__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relationship Graph Traversal Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e42 ">
              <p style="margin-bottom:0;">Source Object API Name</p>
            </td>

            <td data-label="Required in Custom Junction Object?" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e48 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e54 ">
              <p style="margin-bottom:0;">The object type for the primary role in the relationship. (These
                fields don't map, but they refer to the same object type.)</p>
            </td>

            <td data-label="Example Custom Junction Object Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e60 ">
              <p style="margin-bottom:0;">GroupObject__c field, value set to Group__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relationship Graph Traversal Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e42 ">
              <p style="margin-bottom:0;">Target Object API Name</p>
            </td>

            <td data-label="Required in Custom Junction Object?" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e48 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e54 ">
              <p style="margin-bottom:0;">The object type for the secondary role in the relationship. (These
                fields don't map, but they refer to the same object type.)</p>
            </td>

            <td data-label="Example Custom Junction Object Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e60 ">
              <p style="margin-bottom:0;">MemberObject__c field, value set to Contact</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relationship Graph Traversal Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e42 ">
              <p style="margin-bottom:0;">Source Object Field</p>
            </td>

            <td data-label="Required in Custom Junction Object?" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e48 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e54 ">
              <p style="margin-bottom:0;">The field that references the Id field in the source
                object.</p>
            </td>

            <td data-label="Example Custom Junction Object Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e60 ">
              <p style="margin-bottom:0;">MemberId__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relationship Graph Traversal Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e42 ">
              <p style="margin-bottom:0;">Target Object Field</p>
            </td>

            <td data-label="Required in Custom Junction Object?" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e48 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e54 ">
              <p style="margin-bottom:0;">The field that references the Id field in the target
                object.</p>
            </td>

            <td data-label="Example Custom Junction Object Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e60 ">
              <p style="margin-bottom:0;">GroupId__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relationship Graph Traversal Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e42 ">
              <p style="margin-bottom:0;">Source Label Field</p>
            </td>

            <td data-label="Required in Custom Junction Object?" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e48 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e54 ">
              <p style="margin-bottom:0;">A field that labels the source object.</p>
            </td>

            <td data-label="Example Custom Junction Object Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e60 ">
              <p style="margin-bottom:0;">GroupLabel__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relationship Graph Traversal Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e42 ">
              <p style="margin-bottom:0;">Target Label Field</p>
            </td>

            <td data-label="Required in Custom Junction Object?" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e48 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e54 ">
              <p style="margin-bottom:0;">A field that labels the target object.</p>
            </td>

            <td data-label="Example Custom Junction Object Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e60 ">
              <p style="margin-bottom:0;">MemberLabel__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relationship Graph Traversal Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e42 ">
              <p style="margin-bottom:0;">Role Field</p>
            </td>

            <td data-label="Required in Custom Junction Object?" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e48 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e54 ">
              <p style="margin-bottom:0;">A field that labels the primary role in the
                relationship.</p>
            </td>

            <td data-label="Example Custom Junction Object Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e60 ">
              <p style="margin-bottom:0;">MemberRole__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relationship Graph Traversal Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e42 ">
              <p style="margin-bottom:0;">Comment Field</p>
            </td>

            <td data-label="Required in Custom Junction Object?" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e48 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e54 ">
              <p style="margin-bottom:0;">A comment field.</p>
            </td>

            <td data-label="Example Custom Junction Object Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e60 ">
              <p style="margin-bottom:0;">Comments__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relationship Graph Traversal Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e42 ">
              <p style="margin-bottom:0;">Strength Field</p>
            </td>

            <td data-label="Required in Custom Junction Object?" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e48 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e54 ">
              <p>An integer field that specifies the strength of the
                relationship.</p>
              <p>For a radial graph, specify the closeness of the
                relationship on a scale from 1 to 5.</p>
              <p style="margin-bottom:0;">For a Sankey diagram,
                specify the thickness of the flow with a positive integer.</p>
            </td>

            <td data-label="Example Custom Junction Object Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e60 ">
              <p style="margin-bottom:0;">DedicationLevel__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relationship Graph Traversal Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e42 ">
              <p style="margin-bottom:0;">Start Date Field</p>
            </td>

            <td data-label="Required in Custom Junction Object?" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e48 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e54 ">
              <p>A date field that specifies when the relationship
                started.</p>
              <p style="margin-bottom:0;">For a Timeline graph, this value must be specified or
                the graph shows no data for the relationship.</p>
            </td>

            <td data-label="Example Custom Junction Object Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e60 ">
              <p style="margin-bottom:0;">JoinDate__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relationship Graph Traversal Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e42 ">
              <p style="margin-bottom:0;">End Date Field</p>
            </td>

            <td data-label="Required in Custom Junction Object?" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e48 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e54 ">
              <p style="margin-bottom:0;">A date field that specifies when the relationship ended.</p>
            </td>

            <td data-label="Example Custom Junction Object Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e60 ">
              <p style="margin-bottom:0;">LeaveDate__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relationship Graph Traversal Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e42 ">
              <p style="margin-bottom:0;">Influence Score Field</p>
            </td>

            <td data-label="Required in Custom Junction Object?" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e48 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e54 ">
              <p style="margin-bottom:0;">An integer field that specifies the source's level of influence on
                the target on a scale from 1 to 5.</p>
            </td>

            <td data-label="Example Custom Junction Object Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e60 ">
              <p style="margin-bottom:0;">LeadershipLevel__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relationship Graph Traversal Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e42 ">
              <p style="margin-bottom:0;">Field List</p>
            </td>

            <td data-label="Required in Custom Junction Object?" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e48 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e54 ">
              <p style="margin-bottom:0;">JSON code that lists other fields to fetch from the Custom Junction
                object.</p>
            </td>

            <td data-label="Example Custom Junction Object Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d380648e60 ">
              <p style="margin-bottom:0;">IsActive__c, YearsInGroup__c</p>
            </td>

          </tr>
        </tbody>
      </table>