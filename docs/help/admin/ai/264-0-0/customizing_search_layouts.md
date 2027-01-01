---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c13f1e97cee30d3e63aa6287759764f3dd830d1cc18ff27009b94aee074937ee
title: Customize Search Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/customizing_search_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.customizing_search_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f00626990c573f66ede23775553a1af63031cf8912d495ff057618f4d5b95d8
description: Search layouts let you determine what users see when Einstein Search returns results. For each unique user profile, you can create search layouts for standard and custom objects, ensuring the layout shows users what’s most relevant to them. Only objects with customizable layouts support profile-specific layouts. The search layout that you configure applies to global and lookup searches.
products:
  - Cross Cloud
release: "264"
---
# Customize Search Layouts

Search layouts let you determine what users see when Einstein Search returns results. For each unique user profile, you can create search layouts for standard and custom objects, ensuring the layout shows users what’s most relevant to them. Only objects with customizable layouts support profile-specific layouts. The search layout that you configure applies to global and lookup searches.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14721e36">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14721e36 ">To define search layouts for custom objects:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14721e36 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

You can customize search layouts on a per-object basis. Users who don’t have a profile-specific layout assigned to them see the default search results layout. Look at search layout guidelines, limitations, and other layout options for your users.

- **[Search Layout Guidelines](https://help.salesforce.com/s/articleView?id=ai.search_layout_guidelines.htm&release=264.0.0&type=5)**  
    Before customizing your layouts, keep in mind the fields that are included in a search layout.
- **[Search Layouts Limitations](https://help.salesforce.com/s/articleView?id=ai.customize_searchlayout_notes.htm&release=264.0.0&type=5)**  
    Understand the restrictions around search layouts.
- **[Edit Your Search Layout](https://help.salesforce.com/s/articleView?id=ai.search_edit_layouts.htm&release=264.0.0&type=5)**  
    Take a look at how you can edit and customize your search layout to best fit your users needs.
- **[Additional Layout Configurations](https://help.salesforce.com/s/articleView?id=ai.search_layout_config.htm&release=264.0.0&type=5)**  
    Customize your users search layouts further by including more filtering and sorting options, and modifying Action buttons and Related List Quick Links.

#### See Also

- [Secondary Field Usage and Limitations](https://help.salesforce.com/s/articleView?id=ai.search_lookup_faq_secondary_field_lex.htm&release=264.0.0&type=5 "The secondary field provides context to help you determine which record is the one you’re looking for. From the global search bar, the secondary field is beneath the record name and next to the object type. For lookups, it’s below the record name. Advanced lookup matches results against all searchable fields in a record, including the secondary field, while lookup suggestions don’t.")
- [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&type=5&language=en_US)
- [Actions in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.actions_in_lex.htm&type=5&language=en_US)