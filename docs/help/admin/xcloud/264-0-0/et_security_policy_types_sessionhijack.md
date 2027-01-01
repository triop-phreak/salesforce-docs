---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edb556fcac21f6512f84962cc556880463151fb40786c26b8a8be088bc0b911d
title: SessionHijackingEventStore Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/et_security_policy_types_sessionhijack.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.et_security_policy_types_sessionhijack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d704b638c334af919fb09b49db646be6c999c2a561c74057628c8c8b1a59fabb
description: Session hijacking event policies monitor when unauthorized users gain ownership of a Salesforce user’s session with a stolen session identifier.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# SessionHijackingEventStore Policies

Session hijacking event policies monitor when unauthorized users gain ownership of a Salesforce user’s session with a stolen session identifier.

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
| SessionHijackingEventStore | CurrentUserAgent, CurrentIp, CurrentPlatform, CurrentScreen, CurrentWindow, PreviousUserAgent, PreviousIp, PreviousPlatform, PreviousScreen, PreviousWindow, Score, SourceIp, UserId, Username | Notifications |

## What You Can Do with It

Create a policy that can:

- Generate an in-app notification when Salesforce detects a session hijacking attack on your org with a score greater than 10.
- Send you an email when Salesforce detects a session hijacking attack from a specific IP address.

For more information on the SessionHijackingEventStore object, see [SessionHijackingEventStore](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_sessionhijackingeventstore.htm#:~:text=\(1600.0%2C1920.0\).-,Score,-Type)