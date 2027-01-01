---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17a41dbadd3cb0e2c4028464875b95f47c6a17a0690c520e50368f13004b8d01
title: Specify Lookup Search Filter Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_enhanced_lookup_specify_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_enhanced_lookup_specify_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b7a9ddc9c5f5d6680deb5ac9466e94c2571465a346f0e74fa994aef3221432d
description: After enabling enhanced lookups, specify which fields users can use to filter lookup search results. If you don't specify any fields, your users can't use filters in enhanced lookup dialogs. Enhanced lookups are available only for specific objects.
products:
  - Cross Cloud
release: "264"
---
# Specify Lookup Search Filter Fields

After enabling enhanced lookups, specify which fields users can use to filter lookup search results. If you don't specify any fields, your users can't use filters in enhanced lookup dialogs. Enhanced lookups are available only for specific objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21829e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21829e65 ">To specify lookup filter fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21829e65 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the management settings for an object, go to **Search Layouts**.
2. For the Lookup Filter Fields layout, click **Edit**.
3. Use the arrows to add or remove fields from the layout and to define the order in which the fields display. You can add up to six filter fields to the Selected Fields list. To select more than one field, use CTRL+click, or SHIFT+click to select multiple items in a range.
4. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note If you enable enhanced lookups in your org, it is also enabled for the Visualforce pages you create. However, enhanced fields aren’t available for Salesforce sites.

#### See Also

- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&type=5&language=en_US)
- [Configure Lookup Search Results in Salesforce Classic](https://help.salesforce.com/s/articleView?id=ai.search_enhanced_lookup_configure.htm&release=264.0.0&type=5 "After you’ve defined lookup fields, configure your search settings. Enable enhanced lookups and lookup auto-completion, and start customizing your lookup filter fields.")
- [Searchable Fields by Object in Salesforce Classic](https://help.salesforce.com/s/articleView?id=ai.search_fields_cex.htm&release=264.0.0&type=5 "Your search results for a particular object depend on two factors: the type of search and the searchable fields for that object. Salesforce Classic has several search types—sidebar, advanced, global, and lookup.— Each type searches a unique set of fields for each object. Learn which search types and searchable fields are available for a given object.")