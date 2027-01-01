---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98099fdaabb4ca8fcdf1f28869c2175da529615baf952bc26cfb041748605e61
title: How Multi-Object Components Work
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_multi_object_components_understand.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_multi_object_components_understand.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e67f7771234e29d03945e7dfe18248dde4b42c1ba37f62c64a1faa10ebd8bbd1
description: With the Life Sciences multi-object Lightning components, users can create, edit, and view records that include fields from multiple objects on a single page.
products:
  - Life Sciences
release: "264"
---
# How Multi-Object Components Work

With the Life Sciences multi-object Lightning components, users can create, edit, and view records that include fields from multiple objects on a single page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Multi-Object Lightning Components

The Life Sciences Customer Engagement managed package includes these Lightning components that support multi-object layouts.

- The MultiEntityCreateOverride component overrides the New action so users can populate fields and create multiple records at once.
- The MultiEntityEditOverride component overrides the Edit action so users can update fields from multiple records at once.
- The Multi-Object Record View component shows the details from related objects on a single Lightning record page.

## Supported Objects

The account object supports these components to include fields from the healthcare provider object. To override the New button on the account object, use the Search Before Create component. See [Configure Advanced Search (Search-Before-Create) for Accounts](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_configure_search_before_account_creation.htm&release=264.0.0&type=5 "Enable advanced search (a search-before-create step) for accounts, and configure the search criteria and results shown on the Advanced Search page.").

- MultiEntityEditOverride
- Multi-Object Record View

The inquiry object supports these components to include fields from the case object.

- MultiEntityCreateOverride
- MultiEntityEditOverride
- Multi-Object Record View

The visit object supports these components to include fields from the provider visit object. The provider visit object also supports these components to show visit fields.

- MultiEntityEditOverride
- Multi-Object Record View

## Considerations

When you set up multi-object components, keep these considerations in mind.

- Multi-object components are available only for supported objects.
- Multi-object components support objects with multiple object types, picklist assignments, and picklist field dependencies.
- Record detail pages that include a multi-object component don't support inline editing.
- When users create records with a multi-object component, if one record has an error, no new records are created.
- When users create or edit records by using a multi-object component, validation rules and errors appear at the top of the page rather than inline.
- The details that appear in each component depend on the existing parent records and related records.
- When users create or edit records with a multi-object component, fields that are set to read-only on the page layout aren't prepopulated.
- On the Life Sciences Cloud mobile app, Visit and Provider Visit are combined into one record when a user edits a visit on the Visit Engagement page. If Visit and Provider Visit have a field with the same API name, the Visit Engagement page shows the Visit value. This combined record doesn't apply when users edit the visit with the standard page layout. The desktop site renders a separate form for each object, and each form saves only its own object.