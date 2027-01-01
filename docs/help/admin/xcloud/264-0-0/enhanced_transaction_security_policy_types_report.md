---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2afe13a4f5dd5a7d70b4a7b860e0aa6773500158684711473b7752f1f2029f0
title: ReportEvent Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/enhanced_transaction_security_policy_types_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_policy_types_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dffcdb54f97c729b3d82e8f382efff81b72abc04183c3fc2f69dc63556316d5
description: Report event policies monitor when data is viewed or downloaded from your reports.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# ReportEvent Policies

Report event policies monitor when data is viewed or downloaded from your reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning
            Experience.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions</p>
            <p style="margin-bottom:0;">Requires Salesforce Shield or Salesforce Event Monitoring add-on
              subscriptions.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Policy at a Glance

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157623e74">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157623e77">Conditions Available in Condition Builder</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157623e80">Actions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157623e83">Considerations</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" id="enhanced_transaction_security_policy_types_report__report_event_type" style="vertical-align:top;" headers="d157623e74 ">ReportEvent</td>

            <td data-label="Conditions Available in Condition Builder" class="slds-cell-wrap" id="enhanced_transaction_security_policy_types_report__report_conditions" style="vertical-align:top;" headers="d157623e77 ">Dashboard ID, Dashboard Name, Description, Event Source,
              Format, Is Scheduled, Name, Name of Columns, Number of Columns, Operation, Owner ID, Queried
              Entities, Report ID, Rows Processed, Scope, Session Level, Source IP, User ID,
              Username</td>

            <td data-label="Actions" class="slds-cell-wrap" id="enhanced_transaction_security_policy_types_report__report_actions" style="vertical-align:top;" headers="d157623e80 ">Block, Notifications, Multi-Factor Authentication (for UI
              logins)</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d157623e83 ">
              <p>Multi-factor authentication (MFA) policies apply to the following UI-based report actions:</p>
              <ul>
                <li>Printable View</li>
                <li>Report Export (enabled by default)</li>
                <li>Report Run (in Salesforce Classic only)</li>
              </ul>
              <p style="margin-bottom:0;">Multi-factor authentication isn’t supported for reports in Lightning pages, so the
                action is upgraded to Block.</p>
            </td>

          </tr>
        </tbody>
      </table>

## What You Can Do with It

Create a policy that can:

- Require multi-factor authentication for all users accessing or downloading reports over a specific size. For maximum coverage, write a policy that notifies you and blocks access to reports that process more than a certain number of rows.
- Block downloads for specific user IDs, report IDs, and dashboard IDs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The values captured by transaction security policies are unique API names, which can be retrieved by performing REST API Describe calls on the object. When creating a ReportEvent policy, make sure that the values you want the conditions to check for are unique API names, not display labels. For example, a “Name of Column” condition checks for values that match the metadata information retrieved from a Describe call on the report, not the column headers displayed on the report. Refer to the [Salesforce Report and Dashboard REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_analytics.meta/api_analytics/sforce_analytics_rest_api_getbasic_reportmetadata.htm) for more information.

## ReportExport Enabled by Default

The default TSP is configured on Report Events and uses the following condition logic to determine when to trigger MFA enforcement:

```
(Operation = ReportExported OR Operation = ReportExportedUsingExcelConnector) AND RowsProcessed > 10,000
```

The table below describes each condition in the policy:

 
| Condition | Description |
| --- | --- |
| Operation = ReportExported | Triggers when a user exports a report from the Salesforce UI. |
| Operation = ReportExportedUsingExcelConnector | Triggers when a user exports a report using the Excel connector. |
| RowsProcessed > 10,000 | Applies the policy only when the export contains more than 10,000 rows. |

When the conditions are met, the user is required to complete multi-factor authentication before the export can proceed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The default TSP for report exports applies only to report exports performed through the Salesforce UI. API-based exports aren’t covered.