---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d0a9eaea8ba5f2e5531cedc84355b51e7f5017638c450b354ac5965c38c95fe
title: View Experiment Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_exp_analytics_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73484ae2283c0a38e48d1efb211cb04e2035df507c7394f43cad7531bfb5830a
description: Use the Analytics tab to control an experiment and view summary and detailed results in tables. Use the Data Visualization tab to compare variations against the control cohort in charts and summary cards, and see whether the experiment has a clear winner.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# View Experiment Analytics

Use the Analytics tab to control an experiment and view summary and detailed results in tables. Use the Data Visualization tab to compare variations against the control cohort in charts and summary cards, and see whether the experiment has a clear winner.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14795e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14795e38 ">To view personalization experiment results:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14795e38 ">Personalization User</td>

          </tr>
        </tbody>
      </table>

When viewing experiment analytics, keep these considerations in mind:

- Analytics are available only for experiments in the Started or Archived state.
- Experiment analytics update every 24 hours from the time that an experiment begins.
- You can choose to update analytics manually for an experiment by clicking **Update Analytics Now** on any experiment tab. However, you can start only one manual analytics update an hour.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note To make sure that an experiment has enough data to provide quality analytics, we recommend not manually updating experiment analytics for the first 24 hours.
- Manual analytics updates operate independently from scheduled analytics processing. Starting a manual update doesn’t affect when a scheduled analytics process starts or affect a scheduled analytics process that is currently running.

To view experiment analytics:

1. From the App Launcher, search for and select **Experiments**.
2. Locate and open the experiment that you want to view analytics for.
    
    The Experiment record opens to its Analytics tab, which includes status controls, a results summary, and primary and secondary metric results.
3. Click the **Data Visualization** tab.
    
    The tab shows summary cards and charts for each variation's performance. For details on interpreting the cards and charts, see [Visualizing Experiment Performance](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_data_viz_tab.htm&release=264.0.0&type=5 "Review experiment performance, compare variations against your control variation, and see whether the experiment has a clear winner. The Data Visualization tab shows you which variations won and which need more data or a revised strategy.").

#### See Also

- [Troubleshooting Experiment Analytics](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_troubleshooting.htm&release=264.0.0&type=5 "Use the information in this section to supplement any experiment analytics errors.")
- [Experiment Considerations](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_considerations.htm&release=264.0.0&type=5 "When creating and running an experiment, keep these considerations in mind.")
- [Create an Experiment](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_create.htm&release=264.0.0&type=5 "Create and run experiments to determine which recommender or personalized content performs best for a defined personalization point. Selecting metrics for the experiment to measure, and creating targeting rules for selecting eligible participants, you can test recommender effectiveness against control and variant cohorts that you define.")
- [Manage an Experiment](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_manage.htm&release=264.0.0&type=5 "When you configure and save a personalization experiment and save it, its status is Created. You can start, stop, archive, edit or delete an experiment at any time from the personalization point Related tab.")