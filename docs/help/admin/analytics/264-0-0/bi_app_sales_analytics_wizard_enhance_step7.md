---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2e178f87a17721c8944e97a5f8afe949e947b628fb1a1f4868e35cdc581bfca
title: Questions To Fine-Tune Sales Analytics, Custom Wizard Step 7 of 9
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_sales_analytics_wizard_enhance_step7.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_analytics_wizard_enhance_step7.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f2adf8c56c22c643d860b0b962437533eba1fcb52f53c1ee05d7b58a7bc4ba5
description: Answer questions about data visibility as well as account team, opportunity team, and record type data in Sales Analytics.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Questions To Fine-Tune Sales Analytics, Custom Wizard Step 7 of 9

Answer questions about data visibility as well as account team, opportunity team, and record type data in Sales Analytics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d165341e34">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165341e34 ">To create and manage CRM Analytics apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165341e34 ">Manage CRM Analytics Templated Apps</td>


        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165341e34 ">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165341e34 ">Edit CRM Analytics Dataflows</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note This page is labeled _Step 7 of 9_, even though it’s the fourth page of questions you see after you select custom create. This step is the seventh of nine for creating Sales Analytics with the custom option.

- Question 1: Lets you control user access to data in your app. Here are the available options:
    - Option 1 enforces Salesforce role hierarchy, which means that users can only see data in Opportunities and Accounts owned by them and their subordinates.
    - Option 2 enables team benchmarking. It lets users see data in Opportunities and Accounts owned by them and their subordinates. It also lets users see data from Opportunities and Accounts owned by others at the same level in the role hierarchy.
    - Option 3 lets all users see all Sales Cloud data regardless of role.
- Question 2, mandatory: Select how your app handles Account Team information. Defaults to Option 3, which excludes Account Team data. Select Option 1 to add Account Team member data to datasets or Option 2 to add Account Team data and grant record visibility to members of the team.
- Question 3, mandatory: Select how your app handles Opportunity Team information. Defaults to Option 3, which excludes Opportunity Team data. Select Option 1 to add Opportunity Team member data to datasets or Option 2 to add Opportunity Team data and grant record visibility to members of the team.
- Question 4, optional. Only appears if your app detects that you segment opportunities by record types. Choose record types and CRM Analytics excludes _unselected_ record types from datasets. Leave this question blank to include _all_ record types.