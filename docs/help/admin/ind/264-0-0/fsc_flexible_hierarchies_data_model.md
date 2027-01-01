---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 028c41003ae456e0daac11d1260bad2c6b4919310b94046c3e45e30e388036a6
title: Flexible Hierarchies Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ad693d76d22fb1bb225ed330a092ba0289760f2159e04114b0f9e9e96f5bbf4
description: The Flexible Hierarchies data model includes Flexible Hierarchy and related objects to create and manage hierarchies according to your business requirements.
products:
  - Financial Services
release: "264"
---
# Flexible Hierarchies Data Model

The Flexible Hierarchies data model includes Flexible Hierarchy and related objects to create and manage hierarchies according to your business requirements.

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

Flexible hierarchies provide a visualization layer for your Salesforce data. Unlike standard hierarchies that require lookup or master-detail relationships, you can group and visualize records even if they aren't connected in the schema.

Define your hierarchy by the nodes that you add. You can structure your hierarchy based on your business logic rather than your Salesforce data model. To provide this flexibility, the system uses a dedicated wrapper data model that manages your hierarchy structure without altering your Salesforce object records.

Review these objects of the Flexible Hierarchies data model. Organizations can configure their systems to insert ‌flexible hierarchy-related details into the Flexible Hierarchy and related object records.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71600e74">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71600e77">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d71600e74 ">
              <p>Name: Flexible Hierarchy</p>
              <p style="margin-bottom:0;">API Name: FlexibleHierarchy</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71600e77 ">Represents the hierarchy. This record defines your entire hierarchy. Use this
              object to name your hierarchy, identify its unique root node, and manage its
              status.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d71600e74 ">
              <p>Name: Flexible Hierarchy Node</p>
              <p style="margin-bottom:0;">API Name:
                FlexibleHierarchyNode</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71600e77 ">Represents a single point in your hierarchy that points to a specific
              Salesforce record. For example, one node can point to an account, while the node
              next to it points to a contact or a case. Because the node doesn't alter the
              underlying Salesforce record, the same account can exist in multiple hierarchies
              simultaneously. User access to the underlying records is enforced when viewing
              hierarchies. If a user doesn't have access to an underlying record, its details
              don't appear in the grid or graph views. These views also enforce field-level
              security for the underlying fields.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d71600e74 ">
              <p>Name: Flexible Hierarchy Node Relationship</p>
              <p style="margin-bottom:0;">API Name:
                FlexibleHierarchyNodeRela</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71600e77 ">
              <p>Define how nodes relate to one another to represent your hierarchy structure.
                You can: </p>
              <ul>
                <li>Establish the rules that determine how nodes at one level connect to the
                  immediate next level (parent - child, descendants). To define a relation,
                  specify a parent and child object.</li>

                <li>Optionally, reference an underlying junction object, such as an
                  Account-Account Relation or Account-Contact Relation, that relates the business
                  data. For example, in an account hierarchy, a Parent Account (parent) connects
                  to a Child Account (child). If accounts are linked through an Account-Account
                  Relation record, you can reference that through the junction object.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d71600e74 ">
              <p>Name: Flexible Hierarchy Node Summary</p>
              <p style="margin-bottom:0;">API Name: FlexHierNodeSummary</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71600e77 ">Represents rollup data for a hierarchy node, including direct, child, and total
              aggregate values.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d71600e74 ">
              <p>Name: Flexible Hierarchy Validation Job Run</p>
              <p style="margin-bottom:0;">API Name: FlexHierVldJobRun</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71600e77 ">Represents an execution instance of a hierarchy validation job that includes
              validation requests for one or more hierarchies. </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d71600e74 ">
              <p>Name: Flexible Hierarchy Validation Job Run Item</p>
              <p style="margin-bottom:0;">API Name:
                FlexHierVldJobRunItm</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71600e77 ">Represents the execution status and results for a specific hierarchy processed
              in a validation job.</td>

          </tr>
        </tbody>
      </table>

## Visualize Disconnected Data

Place separate objects in a hierarchy, such as object A and object B, in the same visual tree even if no relationship or junction object connects them. With flexible hierarchies, you can create a relationship for your business views without modifying your data schema.

## Visualize Connected Data

Even when records are connected, such as accounts and contacts by using Contacts to Multiple Accounts, you can select which relationships to show. Use flexible hierarchies to provide a focused workspace that filters irrelevant data. For example, if an account has 50 contacts, create a legal hierarchy that includes only the 5 legal contacts, and build a separate service hierarchy that includes only the service contacts.

#### See Also

- [_Salesforce Developer Documentation:_ Flexible Hierarchies Data Model](https://developer.salesforce.com/docs/platform/data-models/guide/flexible-hierarchies.html)