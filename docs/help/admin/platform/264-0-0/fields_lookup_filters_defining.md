---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21d4b3a5c7c414877f8b8ec7561b420ed4d2a5446169e638997925dc1bcec54b
title: Define Lookup Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_lookup_filters_defining.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_defining.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70f8a42443592ae7391ca24b430efc5d62a4851dc0dd49d4b52ffcda13f7167b
description: Create and define lookup filters. Lookup filter criteria can compare fields of different types as long as they are compatible. Value-based filters are supported in Lightning Experience and Salesforce Classic.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Define Lookup Filters

Create and define lookup filters. Lookup filter criteria can compare fields of different types as long as they are compatible. Value-based filters are supported in Lightning Experience and Salesforce Classic.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except for <strong>Database.com</strong>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59166e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59166e70 ">To define lookup filters:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59166e70 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the management settings for the field’s object, go to Fields.
2. Click **Edit** next to the name of the lookup or master-detail relationship field to which you want to apply the filter.
3. In the Lookup Filter Options section, click **Show Filter Settings**.
4. Specify the filter criteria a record must meet to be a valid value. To specify criteria, click **Insert Suggested Criteria** and choose from a list of suggested criteria, or manually enter your own criteria.
    
    - In the first column, click the lookup icon or start typing in the text box and select a field.
    - In the second column, select an operator.
    - In the third column, select Value if Salesforce should compare the field in the first column with a static value, or select Field if Salesforce should compare the field in the first column with the value of another field.
    - In the fourth column, enter the value or select the field that Salesforce should compare with the field in the first column.
    - Click **Add Filter Logic** to add Boolean conditions.
    - Select a suggested field from the Field text box. You can only select fields on the current record, the lookup object, or the user record. You can also choose related fields that are one relationship away from the lookup object. Salesforce assists you by listing the available fields and relationships when you click the lookup icon or click inside the text box.
5. Specify whether the filter is required or optional. For fields with optional lookup filters (Salesforce Classic only), values that match the lookup filter criteria appear in the lookup dialog. To remove the filter and view all search results for the lookup field, users can select **Show all results** in the lookup dialog. Also, optional lookup filters let users save values that don't match the lookup filter criteria without Salesforce displaying any error message. In Lightning Experience, all filters are required, even if admins specify them as optional in Setup. There’s no **Show all results** view.
    
    For required lookup filters, specify whether you want Salesforce to display the standard error message or a custom message when a user enters an invalid value.
6. Optionally, enter text to display in the lookup search dialog. Consider text that guides users in their searches and explains the business rule that the lookup filter implements.
7. Leave Enable this filter selected.
8. Save your changes.

#### See Also

- [Considerations for Lookup Filters](https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_notes.htm&release=264.0.0&type=5 "Follow these guidelines when creating lookup filters.")
- [Dependent Lookups](https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_dependent_lookups.htm&release=264.0.0&type=5 "A dependent lookup is a relationship field with a lookup filter that references fields on the source object. For example, you can configure the case Contact field to only show contacts associated with the account selected in the case Account Name field.")
- [Lookup Filter Examples](https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_examples.htm&release=264.0.0&type=5 "Various examples for record types, record status, roles, and complex configurations in lookup filters.")
- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&release=264.0.0&type=5 "Salesforce lets you personalize your object model with features like custom fields, page layouts, and validation rules. Depending on which experience of Salesforce you have enabled, these customizations are located in different areas of Setup.")