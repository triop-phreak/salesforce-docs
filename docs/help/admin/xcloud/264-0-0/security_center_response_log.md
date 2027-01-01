---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba0de063e33bcda013d7d3497deb972347d5016803201794338f22cb052139f3
title: Security Center Response Log
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_response_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_response_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45ef760d848a6b596d1e6fb5059ca207c87d002a278282413e2f97efba901174
description: The Security Center Response Log is a read-only list of automated threat containment actions that Salesforce Security performs on your organization's behalf. Use the log to quickly identify which threats are resolved and focus your attention where it's needed.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Security Center Response Log

The Security Center Response Log is a read-only list of automated threat containment actions that Salesforce Security performs on your organization's behalf. Use the log to quickly identify which threats are resolved and focus your attention where it's needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79676e73">User
            Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79676e73 ">To view Security Center pages:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79676e73 ">View Security Center Pages</td>

        </tr>
      </tbody>
    </table>

For each threat, the Response Log shows the type of action taken, its status, its target entity (for example, a user), and timestamps for the threat detection and the action taken. Because the log shows only completed actions, you can quickly identify which threats are resolved and focus on items that still need your attention.

Click an action to view response event details.

![Security Center Response Log showing 10 actions of type Step-Up MFA Reauthorization, along with status, action performed by, target entity, and timestamps.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/sc_response_log_list.png)

- **[View the Security Center Response Log](https://help.salesforce.com/s/articleView?id=xcloud.security_center_view_response_log.htm&release=264.0.0&type=5)**  
    Monitor automated threat containment actions that Salesforce Security performs on your organization's behalf from the Security Center Response Log.