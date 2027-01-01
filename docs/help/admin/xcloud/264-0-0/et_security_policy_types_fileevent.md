---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03f4a1a347bb75f3ad74aafa0299494064465821eee77d6948daf4ed096aea4e
title: FileEvent Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/et_security_policy_types_fileevent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.et_security_policy_types_fileevent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 164bcfe32ffe9c20eccb4ac1847991afd678f05733c918f68223bff9d197c789
description: File event policies detect file-related events, such as when a user downloads a file containing sensitive information.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# FileEvent Policies

File event policies detect file-related events, such as when a user downloads a file containing sensitive information.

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
| FileEventStore | Can Download PDF, Content Size, Content Download ID, Content Version ID, Evaluation Time, File Action, File Name, File Source, File Type, Is Latest Version, Policy Outcome, Process Duration, Session Level, Source IP, Transaction Security Policy ID, User ID, Username, Version Number | Block, Notifications |

## What You Can Do with It

Create a policy that can:

- Notify administrators when a user attempts to preview a specific file.
- Block downloads for specific user IDs, version IDs, and document IDs.