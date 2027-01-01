---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fd39a7a92b029ab9fe5ab38ad8a86d49e4472dde7db9be53137b187f97c7fdf
title: Configure Search Layouts in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_unified_results_customize_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_unified_results_customize_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddac1ce383a377a3c8937c0a519e1bfbae7327a52ee41738c30134ca83f4de66
description: Search layouts let you determine what users see when search returns results. You can create search layouts for standard and custom objects, ensuring the layout shows users what’s most relevant to them. Layouts are applied on a per-object basis. The modifications you make for an object’s layout applies to all users.
products:
  - Cross Cloud
release: "264"
---
# Configure Search Layouts in Salesforce Classic

Search layouts let you determine what users see when search returns results. You can create search layouts for standard and custom objects, ensuring the layout shows users what’s most relevant to them. Layouts are applied on a per-object basis. The modifications you make for an object’s layout applies to all users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33305e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33305e65 ">To change search layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33305e65 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

You can customize search results, lookup dialogs, and key lists on custom tab home pages, selecting a different set of fields to show in each layout. You can also select which fields on the results page that users can filter and sort by. You can also edit custom buttons. Make sure to consider how users interact with each object before customizing layouts.

Search layout considerations:

- Each object has a default layout.
- You can add up to 10 fields to each search layout. For the Salesforce mobile app, iOS and Android, only the first six fields are shown in the layout.
- For custom objects, if the Name field is defined as a text type, it’s mandatory and it’s always the first column on the search results page. You can’t remove this field from the layout unless you define the Name field as an autonumber type. If the field is an autonumber, it’s not mandatory and you can remove it from the layout.

1. From Setup, in the Quick Find box, type search layouts. A list of objects is shown.
2. From the list of objects, find the object you want to customize and below it select **Search Layouts**.
3. From the list of search layouts, edit the specific layout you want to modify.
    - **Search Results:** lets you determine the fields shown in the returned search results layout.
    - **Search Filter Fields:** lets you select which fields users can filter on to narrow the search results shown.
4. To choose columns, use **Add** and **Remove**. T so reorder columns, use **Up** and **Down**.
5. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note Search result filters defined for an object in the internal org also apply for search results for that object in communities.

#### See Also

- [Customize Search Layouts](https://help.salesforce.com/s/articleView?id=ai.customizing_search_layouts.htm&release=264.0.0&type=5 "Search layouts let you determine what users see when Einstein Search returns results. For each unique user profile, you can create search layouts for standard and custom objects, ensuring the layout shows users what’s most relevant to them. Only objects with customizable layouts support profile-specific layouts. The search layout that you configure applies to global and lookup searches.")
- [Search Layouts Limitations](https://help.salesforce.com/s/articleView?id=ai.customize_searchlayout_notes.htm&release=264.0.0&type=5 "Understand the restrictions around search layouts.")