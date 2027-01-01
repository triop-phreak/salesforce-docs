---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3e9342498139fd0bf682f1b0fdb1cb09f8960664bd14b3f406628f118add756
title: Personalization Standard Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_assign_standard_permission_sets_to_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_assign_standard_permission_sets_to_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a528664661c71fc9ad11ce9aff9f841624110ba6e6f2b12c2ae6d84826d1118
description: Use standard, predefined permission sets to define Salesforce Personalization user roles, or clone a standard permission set and customize it.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Personalization Standard Permission Sets

Use standard, predefined permission sets to define Salesforce Personalization user roles, or clone a standard permission set and customize it.

## Using Standard Permission Sets

Streamline Salesforce Personalization user permission setup using predefined, standard permission sets. You can choose permissions for either the Personalization Admin or Personalization User roles.

- **Personalization Admin**: For users needing full control to configure and manage Salesforce Personalization, this permission set provides create, read, update, and delete access.
- **Personalization User**: Ideal for roles like channel marketers, this permission set enables users to create and manage market-focused personalization features without granting unnecessary access to underlying data configuration.

This table provides details about system permissions granted for each permission set role.

| System Permissions | Personalization Admin | Personalization User |
| --- | --- | --- |
| Access Personalization Platform | Yes | Yes |
| Allows user access Data 360 | Yes | Yes |
| Attribution Model User | Yes | Yes |
| Personalization Intelligence User | Yes | Yes |
| Use CRM Analytics Templated Apps | Yes | Yes |
| View Developer Name | Yes | Yes |

This table provides details about the default object settings for each permission set role.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d17962e149">system permissions</th>
          <th class="slds-cell-wrap" scope="col" id="d17962e152">Personalization admin</th>
          <th class="slds-cell-wrap" scope="col" id="d17962e155">personalization user</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Data Graph Definitions</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Data Model Field</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Data Model Object</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Data Model Taxonomy</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Data Model Category</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Data Space Definitions</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Data Space</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Engagement Signals</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>Create</li>

              <li>Edit</li>

              <li>Delete</li>

              <li>View All</li>

              <li>Modify All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Experiments</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>Create</li>

              <li>Edit</li>

              <li>Delete</li>

              <li>View All</li>

              <li>Modify All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>Create</li>

              <li>Edit</li>

              <li>Delete</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Streaming App Data Connectors</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>Create</li>

              <li>Edit</li>

              <li>Delete</li>

              <li>View All</li>

              <li>Modify All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>Create</li>

              <li>Edit</li>

              <li>Delete</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Personalization Objectives</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>Create</li>

              <li>Edit</li>

              <li>Delete</li>

              <li>View All</li>

              <li>Modify All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Personalization Points</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>Create</li>

              <li>Edit</li>

              <li>Delete</li>

              <li>View All</li>

              <li>Modify All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>Create</li>

              <li>Edit</li>

              <li>Delete</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Personalization Recommenders</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>Create</li>

              <li>Edit</li>

              <li>Delete</li>

              <li>View All</li>

              <li>Modify All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>Create</li>

              <li>Edit</li>

              <li>Delete</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Content Schemas (previously called Response Templates)</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>Create</li>

              <li>Edit</li>

              <li>Delete</li>

              <li>View All</li>

              <li>Modify All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>Create</li>

              <li>Edit</li>

              <li>Delete</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Batch Decisions</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>Create</li>

              <li>Edit</li>

              <li>Delete</li>

              <li>View All</li>

              <li>Modify All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Engagement Signal Compound Metrics</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>Create</li>

              <li>Edit</li>

              <li>Delete</li>

              <li>View All</li>

              <li>Modify All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Attribution Models</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>Create</li>

              <li>Edit</li>

              <li>Delete</li>

              <li>View All</li>

              <li>Modify All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Market Segment Definitions</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>Create</li>

              <li>Edit</li>

              <li>Delete</li>

              <li>View All</li>

              <li>Modify All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="system permissions" headers="d17962e149">Data Object Tag Suggestion</td>
          <td class="slds-cell-wrap" data-label="Personalization admin" headers="d17962e152">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
          <td class="slds-cell-wrap" data-label="personalization user" headers="d17962e155">
            <ul>
              <li>Read</li>

              <li>View All</li>

            </ul>

          </td>
        </tr>
      </tbody></table>

- **[Assign a Standard Permission Set](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_assign_standard_permission_set.htm&release=264.0.0&type=5)**  
    Select a predefined set of permissions to assign Personalization Admin or Personalization user roles to users.
- **[Customize Permission Sets](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_permission_set_create.htm&release=264.0.0&type=5)**  
    While the standard permission sets cover most use cases, you can clone a permission set to create a custom version with more granular control.