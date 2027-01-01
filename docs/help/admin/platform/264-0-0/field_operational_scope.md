---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd34c814e58ba5652e8eec572d90ef86aea77946c6b8766e06361558737d79fc
title: Field Operational Scope
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/field_operational_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.field_operational_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b9dab8246494875024ebff30861120f81b5f93817ae80ac7e8be7eb6d70f135
description: The fields displayed on the Fields Operational Scope page are referenced through the operational scope under these circumstances.
products:
  - Salesforce Platform
release: "264"
---
# Field Operational Scope

The fields displayed on the Fields Operational Scope page are referenced through the operational scope under these circumstances.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;type=5&amp;language=en_US" target="_blank">not available in all orgs</a>)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">AppExchange packages and Visualforce are available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Apex available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41482e102">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41482e102 ">To upload packages:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41482e102 ">Upload AppExchange Packages</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41482e102 ">To view Visualforce dependencies:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41482e102 ">Developer Mode</td>

        </tr>
      </tbody>
    </table>

- If the **Is Updated** checkbox is selected, the field is updated using a database manipulation language (DML) operation, such as `insert` or `update`. For more information, see [Understanding Dependencies](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/about_dependencies.htm).
    
    If the **Is Updated** checkbox is not selected, the field is only referenced within the operational scope. For example, it may be included as part of a `select` statement.
- If the **External ID** checkbox is selected, the field acts as an External ID. An external ID field contains unique record identifiers from a system outside of Salesforce. You can use the sidebar search to find external ID values, and you can use the field in the Lightning Platform API. When using the Data Import Wizard for custom objects and solutions, you can use this field to prevent duplicates.