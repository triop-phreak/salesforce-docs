---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb6af969d0b39d7113358084902ccc2bbf7754c377b221eb316abc67964e45b2
title: Create Interactive FilterSets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_pages_filtersets.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_pages_filtersets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 671c250382e6a99de0ccd2096166b12483a617e821d009e689fe4b2a4113e462
description: Interactive FilterSets enable admins and power users to save different views of their dashboard page by saving the selections made to the interactive filter widgets. You can also apply interactive FilterSets as a filter option within the dashboard page. For example, if your dashboard page displays all your campaigns around the world but you want viewers to quickly see the most successful campaigns in the US.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create Interactive FilterSets

Interactive FilterSets enable admins and power users to save different views of their dashboard page by saving the selections made to the interactive filter widgets. You can also apply interactive FilterSets as a filter option within the dashboard page. For example, if your dashboard page displays all your campaigns around the world but you want viewers to quickly see the most successful campaigns in the US.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d7280e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d7280e38 ">To create Interactive FilterSets </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7280e38 ">Admin and Power User</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note All users can see created FilterSets regardless of their user role and permissions. To clear selected interactive FilterSets, click the options menu when in edit mode, and select **Clear Interactive Filters**.

1. Select the values in the interactive filters that you want to save as an interactive FilterSet.
2. Within the Interactive FilterSet tab on the left, click the **+** icon to open the Interactive FilterSet Name.
3. Save your interactive FilterSet with a meaningful and descriptive name.
4. To save the selections made with the interactive date and interactive compare widgets in the FilterSet, select the **Save Date Interactive/Compare Widget** dates in filtersets checkbox. Every time the user applies the interactive FilterSet, the date is set according to the date range that was configured in the interactive date and interactive compare widgets when the interactive FilterSet was saved.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note If you don’t select this checkbox, the dates selected in the interactive date and interactive compare widgets aren’t saved in the FilterSet. The dashboard page’s default date range is displayed instead.
5. Save the changes.

After you create FilterSets, you can then apply them to dashboard pages from the Filters tab.