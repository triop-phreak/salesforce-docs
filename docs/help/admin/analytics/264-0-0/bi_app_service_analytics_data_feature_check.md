---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1504e87d8dc6eb693c1b5804941b05d5fde132d6b58b563dd054f925dd5dfe4d
title: Service Analytics Wizard Data and Feature Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_service_analytics_data_feature_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_analytics_data_feature_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3b5f2894c1f3a2de57797dc457926aa42c53c851099344491116bc24ad057c3
description: At the start of app creation, Service Analytics scans your org. It checks to make sure you can create the app and looks for features and data to add to your app.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Service Analytics Wizard Data and Feature Check

At the start of app creation, Service Analytics scans your org. It checks to make sure you can create the app and looks for features and data to add to your app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59711e34">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59711e34 ">To create and manage CRM Analytics apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59711e34 ">Manage CRM Analytics Templated Apps</td>


        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59711e34 ">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59711e34 ">Edit CRM Analytics Dataflows</td>

        </tr>
      </tbody>
    </table>

Service Analytics checks your org for data and features when you open the configuration wizard. If it finds any issues you need to correct before creating the app, you see messages that tell you what to do. Position your cursor over the tooltip ![Analytics app tooltip icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_tooltip.png) for more information.

Here are details about each phase of the check.

## Minimum Requirements

Your org must have at least one closed case and one closed task to enable app creation. If you see an error message, go to Service Cloud, close a case and a task, and try creating the app again.

## Features to Add to Your App

The wizard checks to see if you track data about the following in your org.

- Customer satisfaction (CSAT)
- Knowledge
- Case history
- Opportunity
- Queues
- Events
- Business hours
- Case record types
- Opportunity record types
- Telephony
- Chat
- Omni-Channel

The tooltip ![Analytics app tooltip icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_tooltip.png) tells you what features are available in your org. Basic app creation automatically adds those features. Custom app creation lets you choose the ones to add.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note CSAT and knowledge data can only be added using custom app creation.

## Field-Level Security

The wizard checks if the Analytics Integration User has access to all fields needed to create the app using the basic create option. If the Integration User can’t access all fields, you see a warning and the tooltip lists the fields that lack access. Go to Salesforce Setup and provide access to those fields. See [Create Service Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_wave_create.htm&release=264.0.0&type=5 "Follow these steps to create Service Analytics and start uncovering the value of your Salesforce data—fast."), Step 2, for details. Until all fields are available, you can’t use the basic create option.

## Fiscal Calendar Setting

The wizard looks for your org’s fiscal year start date and uses it for Service Analytics. To choose a different fiscal start date, use the app’s Custom create option.