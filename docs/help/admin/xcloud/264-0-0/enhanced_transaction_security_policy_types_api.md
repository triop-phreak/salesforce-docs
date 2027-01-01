---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5153fd2c29c06d15dea754b9ba28a5717b74fb2c0a2d834a8f81e29f037ab8eb
title: ApiEvent Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/enhanced_transaction_security_policy_types_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_policy_types_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd60ae15ce96e4bb3391de42196988c4dad76129d0de2aa97f36460d2c15f74b
description: API events monitor API transactions, such as SOQL queries and data exports.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# ApiEvent Policies

API events monitor API transactions, such as SOQL queries and data exports.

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

   
| Object | Conditions Available in Condition Builder | Actions | Considerations |
| --- | --- | --- | --- |
| ApiEvent | API Type, API Version, Application, Client, Elapsed Time, Operation, Platform, Queried Entities, Query, Rows Processed, Session Level, Source IP, User Agent, User ID, Username | Block, Notifications | Multi-factor authentication isn’t supported. |

## What You Can Do With It

You can monitor user behaviors taken through the API on a granular level. Create a policy that can:

- Block access to particular versions of the API from specific platforms
- Notify you when users run queries that return many rows

## Considerations for ApiEvent Policies

- The supported SOAP, REST, Bulk API, and Bulk API 2.0 calls are `query()`, `query_more()`, and `query_all()`. Transaction Security supports only `query()`. API calls made from Visualforce (via an Apex controller) or XMLRPC aren’t supported in ApiEvent and ApiEventStream.
- For Bulk API and Bulk API 2.0 queries, expect blank values for LoginHistoryId, Client, and UserAgent in ApiEvent. These queries are asynchronous and executed by a background job.