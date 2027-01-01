---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 811101a94e49b3b378d126453b4d2ee618caac42f0a36ad19adfaf7fd9799266
title: ApiAnomalyEventStore Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/et_security_policy_types_apianomalyeventstore.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.et_security_policy_types_apianomalyeventstore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 953dca5f986e800064d4f6ab91ac8b62d5bc5a84ec62c353966ccb185ddc4656
description: API anomaly event policies monitor anomalies in how users make API calls.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# ApiAnomalyEventStore Policies

API anomaly event policies monitor anomalies in how users make API calls.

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
| ApiAnomalyEventStore | User, Username, SourceIp, Score, QueriedEntities, Operation, RowsProcessed, UserAgent | Notifications |

## What You Can Do With It

Create a policy that can:

- Send you an email when Salesforce detects that a user has made more API calls than usual.
- Generate an in-app notification when Salesforce detects an API anomaly event with a score greater than 0.5.