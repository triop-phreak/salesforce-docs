---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f08c683d284f0d5c556333844ad2183c9c0377c2c98986696d59c4eaf9c4a352
title: Work with Rule Violation Analytics for Field Service (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_rule_violation_analytics_work_with.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_rule_violation_analytics_work_with.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c23c92cb73d18e07257a860877a8e82be17fb0e350f392638f13d010f84635c9
description: View rule violation information from your Data Model Objects (DMOs) in Data 360 and use Tableau Next to analyze your data and find useful and actionable insights that can drive business success.
products:
  - Field Service
release: "264"
---
# Work with Rule Violation Analytics for Field Service (Beta)

View rule violation information from your Data Model Objects (DMOs) in Data 360 and use Tableau Next to analyze your data and find useful and actionable insights that can drive business success.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d31460e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31460e74 ">To view rule violation information:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31460e74 ">Data Cloud User</td>

          </tr>
        </tbody>
      </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

1. From the App Launcher, find and select **Data Cloud**.
2. In the Data Streams tab, track the data streams of your imported data. The system continuously monitors incoming data and automatically imports new violation events as they occur. See [Data Streams in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&language=en_US).
3. In the Data Explorer tab, track information from your DMOs. See [View Your Data in Data Explorer](https://help.salesforce.com/s/articleView?id=data.c360_a_view_your_data.htm&language=en_US). You can track data for these objects:
    - Service Schedule Request–includes information related to the manual scheduling operation, such as the operation type, the dispatcher who performed the action, and the relevant scheduling policy.
    - Service Schedule Request Appointment–includes information related to the service appointments associated with the manual scheduling operation.
    - Service Schedule Request Assignment–includes information related to the assignment details, such as scheduling times and travel duration, of a service appointment associated with the manual scheduling operation.
    - Service Schedule Rule Violation–includes information related to the rule violation, such as the violation type and description, associated with the manual scheduling operation.
4. Create comprehensive dashboards in Tableau Next to analyze your data, draw insights, and make data-driven decisions. See [Analyze Data from Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_business_intelligence_analytics.htm&language=en_US).