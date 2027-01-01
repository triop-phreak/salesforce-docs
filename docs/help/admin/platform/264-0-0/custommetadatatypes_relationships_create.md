---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2d291915cea7444c0cefcde1f8daec63b3b3b0d59bc65840ff0ebf27d86c462
title: Create a Relationship to a Custom Metadata Type or Entity Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custommetadatatypes_relationships_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_relationships_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a1af3036a505072fa06534d8c4a0cf0e1078bba62dbbd1659552fdd94a97a1a
description: Create direct relationships to a custom metadata type or entity definition.
products:
  - Salesforce Platform
release: "264"
---
# Create a Relationship to a Custom Metadata Type or Entity Definition

Create direct relationships to a custom metadata type or entity definition.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14008e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14008e80 ">To create custom metadata relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14008e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the detail page of your custom metadata type, click **New** under Custom Fields.
2. For the field type, select **Metadata Relationship**.
3. Select either:
    
    - Another custom metadata type that you want to be the child of the active custom metadata type.
    - **Entity Definition** (Represents the metadata of a standard or custom object)
    
    Public custom metadata types can’t be related to protected custom metadata types.
4. Create a record for storing the metadata relationship.
    
    - If the **Required** box is checked, you can’t create a record for the parent types unless the child type has at least one record. A link to the records of the child custom metadata types is available from the parent custom metadata types record.
    - For entity definitions, select the standard or custom object that represents the entity definition.

You can now query your custom metadata type or entity definition using Apex.

#### See Also

- [Custom Metadata Types](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_overview.htm&release=264.0.0&type=5 "You can create your own declarative developer frameworks for internal teams, partners, and customers. Rather than building apps from data, you can build apps that are defined and driven by their own types of metadata. Metadata is the information that describes the configuration of each customer’s organization.")
- [View Filtering on Metadata Relationship Fields](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_rel_view_filter.htm&release=264.0.0&type=5 "When you create a view and filter on a relationship field of a custom metadata type, use these guidelines for entering the filter values.")