---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8f050069893c6a1cf140afd03ad2895d047351a674c91d29d8868a053855686
title: Apply Filters to a Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_use_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_use_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3115142e597bc5c15beb025e6550be7fc34509de33790aca69b4cf8b3bd550e8
description: Add filters to a report to narrow down the data that you see in reports and focus on what’s relevant to your use case. You can filter by a standard or custom dimension, such as a campaign, email domain, or country, or by a custom measurement, such as an email bounce rate over 60%.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Apply Filters to a Report

Add filters to a report to narrow down the data that you see in reports and focus on what’s relevant to your use case. You can filter by a standard or custom dimension, such as a campaign, email domain, or country, or by a custom measurement, such as an email bounce rate over 60%.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports and Intelligence Reports Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18019e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18019e54 ">To apply filters to reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18019e54 ">Create &amp; Edit</td>

          </tr>
        </tbody>
      </table>

There are three different types of filters:

- **Dimensions** — Filters by a dimension. For example, campaign, email domain, or country.
- **Custom dimensions** — Filters by a customized dimension. For example, filter by an email name that contains the characters “NTO.”
- **Custom measurements** — Filters by a customized measurement. For example, filter by email bounce rate that is over 60%.

1. In Analytics Builder, select **Intelligence Reports**.
2. On the Reports tab, select a report.
3. Under Configuration, click **Add Filter**.
4. To add a dimension, for example, if you want to filter by the campaign name “Birthday”:
    1. Select **Custom Dimensions**.
    2. Search for the required dimension, and enter **Campaign**.
    3. Select the value. In this case, **Birthday**.
    4. To apply the filter, save your work.
5. To add a custom dimension, for example, if you want to filter by an email name that contains the characters “NTO”:
    1. Select **Custom Dimensions**.
    2. Select the dimension from the dropdown list, and select **Email Content Name**.
    3. Select the operator from the dropdown list, and select **Contains**.
    4. Enter the value in the field. In this case, enter “NTO.”
    5. To apply the filter, save your work.
6. You can add multiple operators when filtering to retrieve dimensions that contain specific information according to defined rules. For example, get all the campaigns that contain the names, ‘“welcome” or “birthday” and that come from audiences that contain the letters DE.
    
    ![filter with multiple operators](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/filter_multiple.png)
    
    1. Define the first rule. For example, Audience Name contains DE.
        
        - Select the dimension from the dropdown list, and select **Audience Name**.
        - Select the operator from the dropdown list, and select **Contains**.
        - Enter the value in the field, in this case, enter DE.
    2. Define the match either rule. For example, Campaign matches either ‘Welcome’ or ‘Birthday’
        
        - Select the dimension from dropdown list, and select **Campaign**.
        - Select the operator from the dropdown list, and select **Matches Either**.
        - Enter the value in the field. In this case, use an asterisk (\*) at the beginning and at the end of the value with a comma separating the values. For example, \*Welcome\*, \*Birthday\*.
    3. To apply the filter, save your work.
7. To add a custom measurement, for example, if you want to filter by email bounce rate that equals 80%:
    1. Select **Custom Measurements**.
    2. Select the measurement from the dropdown list, and select **Email Bounce Rate**.
    3. Select the operator from the dropdown list, and select **Greater Than**.
    4. Enter the value in the field. In this case, enter 80%.
    5. To apply the filter, save your work.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)

Tip To add a filter to exclude test emails, search for the Test Email Indicator dimension, and then set it to False. After you do, test emails don’t appear in your pivot tables or reports.