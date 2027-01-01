---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0718b9e394919026d4c8f65bdb38717b6c1b3572e5b57172df3c777a50333670
title: Apply Filters to a Pivot Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_pivot_table_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_pivot_table_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d8bf50b462c80fb74b84d7bdd825ea4601923335f2d6ea8ea95846471ffabf2
description: Add filters to a pivot table to narrow down the data and focus on what’s relevant to your use case. For example, add a filter to focus on a specific email name instead of all the emails in the campaign. Or filter by a campaign name to focus on that campaign.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Apply Filters to a Pivot Table

Add filters to a pivot table to narrow down the data and focus on what’s relevant to your use case. For example, add a filter to focus on a specific email name instead of all the emails in the campaign. Or filter by a campaign name to focus on that campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports and Intelligence Reports Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28984e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28984e54 ">To apply filters to pivot tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28984e54 ">Create &amp; Edit</td>

          </tr>
        </tbody>
      </table>

Let’s see how to set up a filter for the following scenario: you want to see data only for campaigns that contains the words ‘Welcome’ or ‘Birthday’, and whose bounce rate was greater than 60%.

1. Go to Analytics Builder, select **Intelligence Reports**.
2. On the Pivot Tables tab, select the table that you want to apply a filter to.
3. In the Pivot Table Settings window, under **Add Filters**, click the **\+** icon.
4. You can also add a filter directly from the column header.
5. Search for the dimension or measurement that you want to filter by, for example, Campaign.
6. Use the operators to specify how you want to filter. For our example, select **Contains** and enter the value Welcome.
7. To add another condition, click **+Condition**. For example, enter Birthday.
8. To apply both conditions, use an AND statement. If you want to filter for campaigns that contain either word, use an OR statement.
    
    ![filter\_example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_dat_pivot_table_filter_one.png)
9. To add another filter, click **+Add New Filter**.
    
    For example, select **Email Bounce Rate**, set the operator to **Greater Than**, and enter 60%.
    
    ![filter\_with\_condition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_dat_pivot_filter_second.png)
10. Save your work.
    
    Here you can see that the filter was set up correctly.
    
    ![fitler\_results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_dat_pivot_filter_results.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)

Tip To add a filter to exclude test emails, search for the Test Email Indicator dimension, and set it to False.