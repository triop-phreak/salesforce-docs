---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e7d0342aca909e4ace462363b52054c76c26d43b4cfbecb9d409a47b543e617
title: Data Drill Down Questions, Service Analytics Custom Wizard Step 5 of 6
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_service_analytics_wizard_drilldown_step5.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_analytics_wizard_drilldown_step5.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69125726a44f2ade7d41a4e2da524e8a4ec7177e66dfe6e90b50ce74f5b90eff
description: Tell Service Analytics how you prefer to drill into data about cases, including category, type, severity, owner, and reason, and if they’re resolved at first contact.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Data Drill Down Questions, Service Analytics Custom Wizard Step 5 of 6

Tell Service Analytics how you prefer to drill into data about cases, including category, type, severity, owner, and reason, and if they’re resolved at first contact.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69399e34">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69399e34 ">To create and manage CRM Analytics apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69399e34 ">Manage CRM Analytics Templated Apps</td>


        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69399e34 ">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69399e34 ">Edit CRM Analytics Dataflows</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note This page is labeled _Step 5 of 6_, even though it’s the second page of questions you see after you select custom create. This step is the fifth of six for creating Service Analytics with the custom option.

- Question 1, required. Asks about the field you use to categorize cases. Choose the name of the field your business uses most to identify and organize cases, such as service product, type or level.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note This question is the only one you see if you use basic app creation.
- Question 2, optional. Asks about the field you use to record customers’ type of support. Examples include gold, silver, or bronze; and premium and basic.
- Question 3, required. Asks which field you use to categorize case severity—usually the field you use to prioritize cases.
- Question 4, required. Asks which field you use to track case status of case. You filter and analyze cases in dashboards based on your selection.
- Question 5, required. Asks about the field you use to identify topics, reasons, and closure codes of cases. Your selection helps you understand which kinds of cases your team solves most efficiently.
- Question 6, required. Asks you to choose the field you use to track types of cases so you can filter and analyze cases according to support type.
- Question 7, required. Asks you to select the field used to track channels customers use to open cases, such as phone, email, mobile, or web.
- Question 8, required. Asks you to select the object used to track cases according to geography. Options are **Accounts**, **Contacts**, and **Cases**. Defaults to **Accounts**, which is used in basic create.
- Question 9, required. Asks you to indicate the field in the object selected in Question 8 to track cases by geography. Defaults to **Billing State/Province**, which is used in basic create.
- Question 10, required. Asks you to indicate your fiscal year start month. Defaults to January. If your fiscal year is different from calendar year, select another month. Service Analytics supports only standard fiscal periods.
- Question 11, optional: Select dimension fields from the Cases object you haven’t selected in previous questions. Adding dimensions lets you drill into dimensions that are important to your organization. Dimensions are qualitative values, such as date, region, and product name.