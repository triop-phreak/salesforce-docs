---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd923ce0eea2abb2ad3bcae0273ac24e529c8d8be20340cb0b906fefe1a7b3e8
title: Create an Interactive Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_dash_pages_filterset_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_dash_pages_filterset_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb24800cead8d0eed0b1bcb95e41b59b18c58a708e9f8b70fa8b80287e2e7291
description: Interactive filtersets enable you to save various configured views of your dashboard page by saving the selections made to the interactive filter widgets. You can apply filtersets as a filter option within the dashboard page.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create an Interactive Filter

Interactive filtersets enable you to save various configured views of your dashboard page by saving the selections made to the interactive filter widgets. You can apply filtersets as a filter option within the dashboard page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29561e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29561e54 ">To create, edit, and apply filters</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29561e54 ">Create &amp; Edit</td>

          </tr>
        </tbody>
      </table>

1. To enter edit mode, click the pencil icon.
2. Select the values in the interactive filter widgets that you want to save as an interactive filterset.
3. In the Edit page window, click **\+ Interactive Filterset**.
4. Name your interactive filterset.
5. To save the selections made to the interactive date widgets and interactive compare widgets in the filterset, check the **Save Date Interactive/Compare Widget dates in filtersets** checkbox. This checkbox enables the date range for the interactive widgets to be applied to the interactive filterset.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
    
    Note If you don’t select this checkbox, the dates selected within the interactive date widget and interactive compare widgets aren’t applied to the filterset. The dashboard page’s default date range is displayed instead.
6. Save your filterset.
7. You can find the filtersets you created in the Edit Page window, under **Interactive FilterSets**.
8. To clear applied filtersets, click the option icon in the interactive filterset tab, and then click **Clear Interactive Filters**.
9. To delete a created filterset, select the filterset, and then click the bin icon.

All users can see created filtersets regardless of their user role and permissions. To clear selected interactive filtersets, open the options menu when in edit mode and select **Clear Interactive Filters**.