---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3cdcf374a6643a04d46bfde588d1a6c865fa931d89f9b7e98e7b6303dc968ef
title: Delete or Deactivate Lookup Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_lookup_filters_deleting.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_deleting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20939410abb1ecafa947c81d1654478a9834c1ff7bc38cd2109a2f3c212fb28d
description: Deleting a lookup filter permanently removes it. You can’t recover deleted lookup filters.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Delete or Deactivate Lookup Filters

Deleting a lookup filter permanently removes it. You can’t recover deleted lookup filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except for <strong>Database.com</strong>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57629e67">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57629e67 ">To define lookup filters:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57629e67 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the managements settings for the relationship field’s object, go to Fields.
2. Scroll to the Custom Fields & Relationships related list.
3. Click the name of the field containing the lookup filter.
4. Click **Edit**.
5. To deactivate the lookup filter, deselect **Enable this filter**, then save your changes.
    
    Deactivating a lookup filter preserves the lookup filter configuration but:
    
    - Prevents it from applying to the relationship field
    - Prevents it from impacting the cross-object references limit
    - Removes it as a dependency for fields referenced in the lookup filter criteria
6. To delete the lookup filter, click **Clear Filter Criteria**, then save your changes.

#### See Also

- [Dependent Lookups](https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_dependent_lookups.htm&release=264.0.0&type=5 "A dependent lookup is a relationship field with a lookup filter that references fields on the source object. For example, you can configure the case Contact field to only show contacts associated with the account selected in the case Account Name field.")
- [Considerations for Lookup Filters](https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_notes.htm&release=264.0.0&type=5 "Follow these guidelines when creating lookup filters.")
- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&release=264.0.0&type=5 "Salesforce lets you personalize your object model with features like custom fields, page layouts, and validation rules. Depending on which experience of Salesforce you have enabled, these customizations are located in different areas of Setup.")