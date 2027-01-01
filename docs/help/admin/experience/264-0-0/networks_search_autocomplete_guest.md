---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e65917e4c385a6bcfffa5683b6d6aeeed2f0776c8d8246c2e933145d3a527d74
title: Enable Search Autocomplete for Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_search_autocomplete_guest.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_search_autocomplete_guest.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59ff653891c0cc3e3516f9cb7c713ddb2d8bb66b3252210cc26077185b81da23
description: Sometimes you want your Experience Cloud site’s guest users to benefit from the suggestions that come from autocomplete on their search terms. To make it happen, you must explicitly make result types publicly available. For example, when you want guest users to see suggestions for Knowledge articles, you can set up your search component so that Knowledge results are public. After you set up autocomplete, search shows any Knowledge articles that match a guest user’s search terms in autocomplete suggestions.
products:
  - Experiences
release: "264"
---
# Enable Search Autocomplete for Guest Users

Sometimes you want your Experience Cloud site’s guest users to benefit from the suggestions that come from autocomplete on their search terms. To make it happen, you must explicitly make result types publicly available. For example, when you want guest users to see suggestions for Knowledge articles, you can set up your search component so that Knowledge results are public. After you set up autocomplete, search shows any Knowledge articles that match a guest user’s search terms in autocomplete suggestions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46646e36">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46646e36 ">To configure component properties:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46646e36 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Experience Builder, click a search component.
    
    Autocomplete properties are available on most search components.
2. In the search component property editor, open the Autocomplete section and click an object.
    
    The object that you click is an object type that you want to make visible to guest users in search results. When you click an object, a window opens where you can select a different object type. So keep your original selection, or change it here.
3. Select **Publicly available**.
4. Click **Save**.