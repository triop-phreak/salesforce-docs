---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec1f8d3ae9271580d232a81f3d3b9c8dff67527791bc37cf4c279670023b6f8f
title: Considerations for Using Criteria-Based Search and Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/criteria_based_search_filter_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2adba738515ee9fd64fa8defce005cadb73427c57d49c97a17cea7bd2e107ec
description: Review these considerations before you implement and use Criteria-Based Search and Filter.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Considerations for Using Criteria-Based Search and Filter

Review these considerations before you implement and use Criteria-Based Search and Filter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, Nonprofit Cloud for Grantmaking, and Public Sector Solutions. View edition availability. <a href="https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_editions_perms.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and required permissions for Criteria-Based Search and Filter.">View edition availability</a>.</td></tr></tbody></table>

## General Considerations

- When you create criteria field mappings and result field mappings for a searchable object configuration, the mappings are applied to all configurations that use the same searchable object. If you delete the mappings for one configuration record, the mappings are deleted for all other searchable object configurations using the same object.
- The search results panel shows up to 2,000 records. If a search generates more results, only 2,000 records are shown. If you apply aggregation or filter criteria, only the 2,000 records in the results panel are filtered to match the criteria.
- In search criteria configurations that use grouping and aggregation, you can view up to 20 groups in the search results.
- Deleting records in a source object can affect the searchable object. If a record is missing in the source object, the searchable object record is either deleted or the impacted field is set to empty during the next sync job.
- To make custom objects searchable, select the **Allow Search** option in the Search Status section when you create a custom object in Setup.
- When using the **Criteria-Based Search and Filter Intake component** in Screen Flows:
    - The Selected Record IDs output is a JSON-encoded string containing an array of record IDs. Store it in a Text flow variable, then parse it (for example, via an Apex action) into a collection for downstream use.
    - The Maximum Selection property warns users when selections exceed the cap but doesn't prevent selection until they attempt to advance to the next screen.
    - The Search Context JSON must use exact field API names from your Search Configuration. Mismatched field names will be ignored.
    - Read-only fields defined in Search Context prevent users from modifying those filter values during the flow screen interaction.
- Search result actions are visible only to internal users by default. To make an action available to partner or guest users on an Experience Cloud site, set its visibility when you create the action. See [Create a Search Action](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_actions_create.htm&release=264.0.0&type=5 "Configure flows, Lightning web components, or Omniscripts as actions.").

## Bulk Selection Considerations

- The Select All feature allows you to select up to 2,000 records at once for bulk actions. If your search returns more than 2,000 records, only the first 2,000 are included in the selection.
- When **Maximum Selection** is configured in a Screen Flow context, the "Select all across pages" functionality is automatically disabled. Users can only select up to the configured maximum.
- Selection state persists across pagination. When you load additional pages after selecting all records, newly loaded records are automatically included in the selection.
- The results header, next to the search results count, shows a live count of selected records (for example, "2000 selected"). This count updates immediately when you manually deselect individual records after using **Select All**.
- When a flow or OmniScript action opens in a new browser tab, selected record IDs are passed using session storage instead of the URL, regardless of selection size.

## Location-Based Considerations

- Manually edit the field-level security for the Location object for the System Administrator and the Analytics Integration user profiles, and enable Read access on the fields Location and Parent Location.
- The Relative Location field shows a city name, but you can also search by street name, state or province, or any other address attribute that Google MapsTM can use to extract information.
- Location fields can result in a numeric overflow during recipe ingestion and in computations when you run a Data Processing Engine definition to transform data in the searchable object. To resolve the issue, you must adjust the numeric field’s precision or scale to accommodate the numeric value. Reduce the Scale value for all location-based measures in source objects and in the searchable object in Data Manager for the connection you’re using.

## Supported Fields and Field Types

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d872e179">Configuration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d872e182">Supported Field Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d872e179 ">Search Criteria</td>

            <td data-label="Supported Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d872e182 ">
              <ul>
                <li>Text</li>

                <li>Lookup Relationship</li>

                <li>Numeric</li>

                <li>Picklist</li>

                <li>Boolean</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d872e179 ">Search Results Display</td>

            <td data-label="Supported Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d872e182 ">
              <p>For a list view:</p>
              <ul>
                <li>Text</li>

                <li>Picklist</li>

                <li>Boolean</li>

                <li>Date Time</li>

              </ul>
              <p style="margin-bottom:0;">For a card view: Field types supported by OmniStudio FlexCards</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d872e179 ">Search Results Grouping and Aggregation</td>

            <td data-label="Supported Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d872e182 ">
              <ul>
                <li>Text</li>

                <li>Text Area</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d872e179 ">Search Results Filter Fields</td>

            <td data-label="Supported Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d872e182 ">
              <ul>
                <li>Text</li>

                <li>Text Area</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

When selecting a search criteria field, select text-indexed fields that can yield only up to 4,000 records when used in a combination.

Composite, formula, and encrypted fields aren’t supported for search.

#### See Also

- [Considerations for Vehicle Inventory Search in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_search_prereqs.htm&type=5&language=en_US)
- [Considerations for Provider Search in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_provider_search_considerations.htm&type=5&language=en_US)