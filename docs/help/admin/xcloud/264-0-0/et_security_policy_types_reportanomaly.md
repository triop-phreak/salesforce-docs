---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd4cd899ff990734e3d878aa896f10caf026057b7bfca416f04ecf9478fb300d
title: ReportAnomalyEventStore Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/et_security_policy_types_reportanomaly.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.et_security_policy_types_reportanomaly.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b91a85197463b8bb85e07b72d57e7b7c2ce720f16258d5ac47f4d2c6cdd6f56
description: Report anomaly event policies monitor anomalies in how users run or export reports.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# ReportAnomalyEventStore Policies

Report anomaly event policies monitor anomalies in how users run or export reports.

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

  
| Object | Conditions Available in Condition Builder | Actions |
| --- | --- | --- |
| ReportAnomalyEventStore | Report, Score, SourceIp, UserId, Username | Notifications |

## What You Can Do with It

Create a policy that can:

- Send you an email when Salesforce detects that a user has exported more records than usual from a report on Leads.
- Generate an in-app notification when Salesforce detects a report anomaly event with a score greater than 90.