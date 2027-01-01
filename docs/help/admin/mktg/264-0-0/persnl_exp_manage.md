---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f45ab5d207832008bdf049cb4d2bfeb8ae1f7215d5ed50a6c89051c4cfd1112
title: Manage an Experiment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_exp_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f2b89aa36b6a83e78881d58e67814c8e67953126b8405bacfe48e44842fca7c
description: When you configure and save a personalization experiment and save it, its status is Created. You can start, stop, archive, edit or delete an experiment at any time from the personalization point Related tab.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Manage an Experiment

When you configure and save a personalization experiment and save it, its status is Created. You can start, stop, archive, edit or delete an experiment at any time from the personalization point Related tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28442e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28442e38 ">To manage an experiment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28442e38 ">Personalization Points</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28442e38 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28442e38 ">Experiments</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, search for and select **Personalization Points**.
2. Locate and open the personalization point that has the experiment that you want to manage.
3. From the Related tab, locate the row that contains the experiment you want to manage.
4. From the action menu, select the management option that you want to use.
    
     
    | OPTION | DESCRIPTION |
    | --- | --- |
    | Start | This option starts the experiment and places it in the Started state. Once an experiment is started, it can’t be edited. This is meant to minimize introducing any additional changes during the life of the test. |
    | Stop | This option stops the experiment and places it in the Stopped state. After stopping an experiment, you can only archive or delete it. |
    | Archive | This option archives the experiment. Archiving the experiment removes it from the experiment section in the personalization point Related tab. By removing the experiment, you have the option of running a new experiment on the same personalization point. You can no longer run an experiment after you archive it. Archiving the experiment retains all records and data for the experiment. You can access any data for this experiment, or delete it, from the Experiment tab, but you can no longer use it on a personalization point. |
    | Edit | This option opens the experiment configuration for editing. If you haven’t started the experiment yet, you can edit any settings. If you have already started the experiment, you can’t modify any functional settings, including the API name. |
    | Delete | Deletes the experiment completely, including any underlying records. |

#### See Also

- [Experiment Considerations](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_considerations.htm&release=264.0.0&type=5 "When creating and running an experiment, keep these considerations in mind.")
- [Create an Experiment](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_create.htm&release=264.0.0&type=5 "Create and run experiments to determine which recommender or personalized content performs best for a defined personalization point. Selecting metrics for the experiment to measure, and creating targeting rules for selecting eligible participants, you can test recommender effectiveness against control and variant cohorts that you define.")
- [View Experiment Analytics](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_view.htm&release=264.0.0&type=5 "Use the Analytics tab to control an experiment and view summary and detailed results in tables. Use the Data Visualization tab to compare variations against the control cohort in charts and summary cards, and see whether the experiment has a clear winner.")