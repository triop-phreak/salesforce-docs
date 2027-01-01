---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35fe128095c5c07441b3b647927d33a274103b5db635b681e28a81290e673c26
title: Secondary Field Usage and Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_lookup_faq_secondary_field_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_lookup_faq_secondary_field_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c94072cf5ce55a8a614918c2e991620b72316c0e51544a2ae33eeef36c0904a
description: The secondary field provides context to help you determine which record is the one you’re looking for. From the global search bar, the secondary field is beneath the record name and next to the object type. For lookups, it’s below the record name. Advanced lookup matches results against all searchable fields in a record, including the secondary field, while lookup suggestions don’t.
products:
  - Cross Cloud
release: "264"
---
# Secondary Field Usage and Limitations

The secondary field provides context to help you determine which record is the one you’re looking for. From the global search bar, the secondary field is beneath the record name and next to the object type. For lookups, it’s below the record name. Advanced lookup matches results against all searchable fields in a record, including the secondary field, while lookup suggestions don’t.

When you type in the global search bar or do a lookup search, you can get results with similar information. To identify the right record, your results show a secondary field, if available.

For example, Acme Technologies, the secondary field under 1,200 Widgets, helps identify which account this particular opportunity is with.

![secondary fields in search results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/es_secondary_field_examples.png)

## What Determines the Secondary Field?

The secondary field is the first eligible field in the search layout. Not all fields can be secondary fields. When your admin chooses which record fields to show and the order of those fields in the search layout, those choices determine the secondary field.

As you type in the search bar, instant results only include certain types of fields as secondary fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8789e64">Supported Fields in Global Search</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8789e67">Supported Fields in Lookup Search</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8789e70">Unsupported Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Supported Fields in Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d8789e64 ">
              <ul>
                <li>Short-text, phone numbers, and numbers.</li>

                <li>For objects that have an auto-number field as the name field, such as cases, the name
                  field is the secondary field if the name field is removed from the search layouts.</li>

              </ul>
            </td>

            <td data-label="Supported Fields in Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d8789e67 ">
              <ul>
                <li>Date, datetime, and time.</li>

                <li>Currency, number, and percent.</li>

                <li>Short-text, phone numbers, and numbers.</li>

                <li>For objects that have an auto-number field as the name field, such as cases, the name
                  field is the secondary field if the name field is removed from the search layouts.</li>

                <li>Formula fields</li>

                <li>Lookup fields, unless the lookup field is in contacts or opportunities.</li>

              </ul>
            </td>

            <td data-label="Unsupported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d8789e70 ">
              <ul>
                <li>HTML-formatted fields (URL and email)</li>

                <li>Inline image fields</li>

                <li>Picklists</li>

                <li>Long-text fields</li>

                <li>Address-type fields</li>

                <li>Checkboxes</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Secondary Field Considerations

- Secondary fields aren’t always shown for recently viewed items.
- For global search suggestions and lookup suggestions, search only matches against the record name, not against the secondary field. The exception is an object whose record name is an auto-number, such as cases. For auto-number records, search returns results based on the secondary field, unless you disable the searchability of the secondary field in Search Manager.
    - For the secondary field to be searchable, it must be a Text type field.
    - When you select a new secondary field, the new secondary field data isn’t searchable until the content is reindexed.
- If the search results layout includes fields that aren’t supported as secondary fields, no secondary field is shown.
- For contacts and opportunities, the related account lookup field or associated account is the secondary field by default and can’t be customized.
- Lookup suggestions and secondary fields aren’t supported in Experience Cloud sites.
- The secondary field is based on the object's default search layout configuration. An object's profile-based search layout configuration doesn’t affect the secondary field.