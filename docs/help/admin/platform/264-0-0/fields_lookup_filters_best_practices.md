---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a27a83d5f48fd059584c76c6fe17c5084e402b609767f53d53c15b28f0181c65
title: Lookup Filters Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_lookup_filters_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e59c85a6ada18d220604c64d4a6efc0f98e0ea00cec9c73a2ce47bd847787957
description: Use these best practices when you create your lookup filter.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Lookup Filters Best Practices

Use these best practices when you create your lookup filter.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except for <strong>Database.com</strong>.</td></tr></tbody></table>

Custom Help

Define custom help for fields with lookup filters to let users know about the business rule the filter enforces. For example, if the lookup filter restricts the Account Name on opportunities to only allow active accounts, define custom help that states You can only associate active accounts with opportunities.

Error Messages

To guide users who type invalid values, customize lookup filter error messages. For example, if the lookup filter restricts the Account Name on opportunities to only allow active accounts, define an error message that states Value doesn't exist or isn't an active account.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important Salesforce translates the standard error message for required lookup filters, but not custom error messages. Use the Translation Workbench to translate lookup filter custom error messages. To restore the standard error message after modifying it, click **Reset to default message**.

Working with Master-Detail Relationship Fields

When creating a lookup filter on a master-detail relationship field, verify that the current values of the field on all of the detail records meet the criteria you specify. If you specify criteria that an existing value doesn't meet, Salesforce prevents the user from saving changes to the detail record. If this occurs, the user must first modify the value on the master record to meet the criteria. For example, consider a custom object with a master-detail relationship field that points to accounts. If you define a lookup filter that excludes all accounts with a Create Date before 01/01/2009, verify that no existing records of that custom object have a master-detail relationship with any account created before 2009. A quick way to do this is to create a report that shows all accounts with a Create Date before 01/01/2009.

Profile-Based Lookup Filters

When you reference the User object, such as Current User, use Profile: ID in filter criteria to define different filter criteria for different users (example: Current User Profile: ID), or to let administrators enter values that don't match the criteria. Avoid using Profile: Name due to technical limitations on standard and custom profiles.

If you enter Current User Profile: Name or Profile: Name in the Field column of your lookup filter criteria, Salesforce displays a lookup icon in that row. To select from a list of existing profiles rather than typing profile names, click the lookup icon.

Record IDs vs. Record Names

To reference a specific record in filter criteria, use the ID of the record instead of its name. IDs are always unique whereas names aren’t.

Testing

After creating a lookup filter, test it to make sure it isn’t too restrictive. Depending on their permissions, some users have read-only access to some relationship fields; ensure your lookup filters don't prevent those users from editing records critical to their job functions.

Dependent Lookups on Page Layouts and Mini Page Layouts in the Console

When designing page layouts with dependent lookups:

- If a dependent lookup is above its controlling field on a layout, make its lookup filter optional or redesign the layout. Moving a required dependent lookup above its controlling field can confuse users who typically start from the top of a page when entering data.
- Ensure that both the controlling and dependent fields are visible so users can correct invalid values.

Lookup Filters and the Lookup Filter Fields Search Layout

Don’t reference the same fields in both lookup filter criteria and the Lookup Filter Fields search layout. Users might assume that results from their custom search override administrator-controlled lookup filters.

#### See Also

- [Lookup Filters](https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters.htm&release=264.0.0&type=5 "Improve user productivity and data quality with lookup filters. Lookup filters are administrator settings that restrict the valid values and lookup dialog results for lookup, master-detail, and hierarchical relationship fields.")