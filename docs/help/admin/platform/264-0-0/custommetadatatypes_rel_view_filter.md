---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4358b4b009dd8f50912f5f20fed395bd2b63555551ce4179a32ccb521de31d8
title: View Filtering on Metadata Relationship Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custommetadatatypes_rel_view_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_rel_view_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ac4efdaded80deff3976da4440f6d984f78fdfd8424038906f531e4977ce79e
description: When you create a view and filter on a relationship field of a custom metadata type, use these guidelines for entering the filter values.
products:
  - Salesforce Platform
release: "264"
---
# View Filtering on Metadata Relationship Fields

When you create a view and filter on a relationship field of a custom metadata type, use these guidelines for entering the filter values.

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
              <p style="margin-bottom:0;">You can create, edit, and delete custom metadata type
                records from installed packages in: <strong>Group</strong> and <strong>Professional</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table>

Setup doesn’t provide a lookup window because the list of values is potentially long and unwieldy. Use the following guidelines to determine which values to enter when specifying the filter criteria in the Filter By Additional Fields section.

#### See Also

- [Custom Metadata Types](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_overview.htm&release=264.0.0&type=5 "You can create your own declarative developer frameworks for internal teams, partners, and customers. Rather than building apps from data, you can build apps that are defined and driven by their own types of metadata. Metadata is the information that describes the configuration of each customer’s organization.")

## Filter by an EntityDefinition Relationship Field to Find Records that Reference a Particular Object

1. Select the child’s metadata relationship field.
2. Select the operator.
3. For the filter value, enter the object name of the referenced object. To find the object name of a custom object, navigate to its Setup management page. For a standard object, use its API name.

## Filter by a FieldDefinition Relationship Field to Find Records that Reference a Particular Field

1. Select the child’s metadata relationship field.
2. Select the operator.
3. For the filter value, enter the field name of the referenced field. To find the field name of a custom field, navigate to its Setup management page.
4. Specify a separate, additional filter criteria for the controlling entity definition. Both filters are required when filtering on a field definition relationship field.

## Filter by a Relationship Field to Find Records that Reference a Record of Another Custom Metadata Type

1. Select the child’s metadata relationship field.
2. Select the operator.
3. For the filter value, enter the name of the custom metadata type of the parent’s record. To find the name of a custom metadata record, navigate to its detail page.