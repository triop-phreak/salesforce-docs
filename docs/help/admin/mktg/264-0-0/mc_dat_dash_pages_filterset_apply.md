---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1310e886ba9b620f8c79b92f0f733939476be6cbf32592c36a5730b3e17f5427
title: Apply an Interactive Filterset to a Dashboard Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_dash_pages_filterset_apply.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_dash_pages_filterset_apply.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2546386839166f450127c4da673e9609e1a9822d76c16befd57832e3db4c92c
description: After you create an Interactive filterset, any user with access to the dashboard page can apply the interactive filterset to the dashboard page.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Apply an Interactive Filterset to a Dashboard Page

After you create an Interactive filterset, any user with access to the dashboard page can apply the interactive filterset to the dashboard page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15112e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15112e54 ">To create, edit, and apply filters</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15112e54 ">Create &amp; Edit</td>

          </tr>
        </tbody>
      </table>

1. Click the filter icon at the top of the dashboard page to open the **Page Filters** window.
2. Under the **Interactive FilterSet** tab, select the interactive filterset you want to apply to the dashboard page. All widgets that have interactive filters enabled on the dashboard page are filtered according to the selected interactive filterset.
3. To see the details of the filterset, hover over the information icon next to the filterset name.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note If a widget is deleted from a filterset, the filterset still functions. To indicate that the deleted widget is no longer being loaded as part of the filterset, it’s highlighted with red strikethrough text.