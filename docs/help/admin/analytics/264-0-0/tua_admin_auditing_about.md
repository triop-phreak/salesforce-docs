---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f68a4bbadb24c1774f47ad6bc93077fe687c7cea5d2a86e53bd6e453afd773b
title: About Tableau Next Auditing (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_admin_auditing_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_admin_auditing_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37efa3eddbb5265598788da9d2fc87b899ee73a9b9512dc5d2ae34017a277e31
description: Learn how to view auditing data in Tableau Next, which attributes are collected in the AnalyticsUserActivityEvent object, and considerations for using Tableau Next Auditing.
products:
  - Tableau Next
release: "264"
---
# About Tableau Next Auditing (Beta)

Learn how to view auditing data in Tableau Next, which attributes are collected in the AnalyticsUserActivityEvent object, and considerations for using Tableau Next Auditing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Tableau Next Auditing contains pilot or beta services that are subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of these pilot or beta services is at the Customer's sole discretion.

## View Auditing Data in Tableau Next

Audit data is retained for the last 180 days. Collect and store the AnalyticsUserActivityEvent object to create user interaction logs and long term records of Tableau Next usage.

These steps are an overview of how to make the auditing data available in Tableau Next.

- In Data 360, connect the AnalyticsUserActivityEvent object.
- Map the AnalyticsUserActivityEvent object data to DLO and DMO objects.
- In Tableau Next, open your DMO and create a semantic model.
- Use the semantic model as the basis for creating metrics, visualizations, and dashboards where you can view, filter, and query the audit data for investigations, analytics, compliance, and other requirements.

## AnalyticsUserActivityEvent Attributes

These attributes are captured in the audit object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28453e97">Attribute Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28453e100">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28453e103">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28453e106"> Example Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e97 ">
              <p style="margin-bottom:0;"><strong>Id</strong></p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e100 ">Lookup</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e103 ">
              <p style="margin-bottom:0;">Unique identifier for the record</p>
            </td>

            <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e106 ">1mQxx00000003sLEAQ</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e97 "><strong>IsDeleted</strong></td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e100 ">Checkbox</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e103 ">
              <p style="margin-bottom:0;">Indicates if the record has been deleted</p>
            </td>

            <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e106 ">false</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e97 "><strong>Name</strong></td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e100 ">Text (255)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e103 ">Auto-generated unique name for the activity event record</td>

            <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e106 ">X0dbf0d48_f5ab_4349_ad90_3c064ebd8b72</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e97 "><strong>CreatedDate</strong></td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e100 ">Date/Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e103 ">Date and time when the record was created</td>

            <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e106 ">2026-04-23T10:30:25.000+0000</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e97 "><strong>CreatedById</strong></td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e100 ">Lookup (User)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e103 ">ID of the user who created the record</td>

            <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e106 ">005xx000001X7p3AAC</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e97 "><strong>LastModifiedDate</strong></td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e100 ">Date/Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e103 ">Date and time when the record was last modified</td>

            <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e106 ">2026-04-23T10:30:25.000+0000</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e97 "><strong>LastModifiedById</strong></td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e100 ">Lookup (User)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e103 ">ID of the user who last modified the record</td>

            <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e106 ">005xx000001X7p3AAC</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e97 "><strong>SystemModstamp</strong></td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e100 ">Date/Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e103 ">System-generated timestamp of the last update</td>

            <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e106 ">2026-04-23T10:30:25.000+0000</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e97 "><strong>OperationName</strong></td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e100 ">Text (40)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e103 ">Name of the operation performed by the user</td>

            <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e106 ">createDashboard</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e97 "><strong>ServiceName</strong></td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e100 ">Text (40)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e103 ">Name of the service where the activity occurred</td>

            <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e106 ">TableauNext</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e97 "><strong>User</strong></td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e100 ">Text (40)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e103 ">ID of the user who performed the activity</td>

            <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e106 ">005xx000001X7p3</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e97 "><strong>OrganizationType</strong></td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e100 ">Picklist</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e103 ">Type of Salesforce org</td>

            <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e106 ">PRODUCTION</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e97 "><strong>EventTimestamp</strong></td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e100 ">Date/Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e103 ">Timestamp of when the event actually occurred</td>

            <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e106 ">2026-04-23T10:30:25.000+0000</td>

          </tr>
          <tr class="">
            <td data-label="Attribute Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e97 "><strong>AssetAttributes</strong></td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e100 ">Long Text Area (32000)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e103 ">JSON</td>

            <td data-label="Example Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d28453e106 ">{"embeddingContext":"studio","assetId":"0Trxx0000004CQmCAM","assetApiName":"dashboardName","assetName":"sed","templateSource":"","statusMessage":"","assetType":"DASHBOARD","status":"Success"}</td>

          </tr>

        </tbody>
      </table>

## Considerations

Take into account the following considerations about Tableau Next Auditing.

- For each org where you want to capture user interactions, Tableau Next Auditing must be enabled.
- Audit data is retained for the last 180 days.
- The following interactions are not included in the AnalyticsUserActivityEvent object.
    - Concierge & Agentforce conversation.
    - Tracking of Slack collaboration interaction.
    - Auditing data of personal orgs.
    - Semantic model interactions.
    - All permission changes, role assignments, and access-level modifications. Admin changes can be tracked using an [Audit Trail](https://help.salesforce.com/s/articleView?id=xcloud.admin_monitorsetup.htm&type=5&language=en_US).

#### See Also

- [Enable Tableau Next Auditing (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_auditing.htm&language=en_US)