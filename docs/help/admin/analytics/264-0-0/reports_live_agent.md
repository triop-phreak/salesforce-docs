---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a859eec72d08e3bdb43443ac2124745d33adaf2d79424ebeb0085eb806bd1522
title: Chat Session Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_live_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_live_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc6805c01381524c196d0dc01cd12f981f4fb31bf029222335f5feeaac5a5d78
description: Use Chat Session reports to consolidate data about agents’ activities while they chat with customers–for example, how long agents are online or how many chat requests are assigned to them.
products:
  - Cross Cloud
release: "264"
---
# Chat Session Reports

Use Chat Session reports to consolidate data about agents’ activities while they chat with customers–for example, how long agents are online or how many chat requests are assigned to them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Performance</strong> Editions and in <strong>Developer</strong> Edition orgs
              that were created after June 14, 2012</p>
            <p style="margin-bottom:0;">Available in: <strong>Essentials</strong>,
              <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions with Service Cloud or Sales
              Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table>

A report type defines the set of records and fields available to a report based on the relationships between a primary object and its related objects. Reports display only records that meet the criteria defined in the report type. You can create a custom report type for Chat sessions to aggregate data about your agents’ activity while they support customers. These reports include data for all of the chats that occurred during a specific Chat session.

Customize Chat session reports to include columns of information about any of the following categories, as well as any custom fields related to Chat sessions:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:31.5%"> <col style="width:68.5%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Column Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Description</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agent: Full Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Name of the agent associated with the session.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Assistance Flags Lowered (Agent)</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of times an agent lowered an assistance flag during a Chat Session.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Assistance Flags Lowered (Supervisor)</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of times a supervisor lowered an assistance flag during an agent’s Chat Session.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Assistance Flags Raised</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of times an agent raised an assistance flag during a Chat Session.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Chat Requests Assigned</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of chat requests assigned to an agent.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Chat Requests Declined (Manually)</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of chat requests declined manually by an agent.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Chat Requests Declined (Push Timeout)</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of chat requests that timed out while assigned to an agent.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Chat Requests Engaged</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of chats in which an agent was engaged during the session.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Created By: Full Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Full name of the creator of the session record.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Created Date</td><td class="slds-cell-wrap" style="vertical-align:top;">Date the session record was created.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Last Modified By: Full Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Full name of the person who last modified the session record.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Last Modified Date</td><td class="slds-cell-wrap" style="vertical-align:top;">Date the session record was last modified.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Chat Session ID</td><td class="slds-cell-wrap" style="vertical-align:top;">ID of the Chat session record.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Chat Session Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Automatically generated ID of the Chat session.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Login Time</td><td class="slds-cell-wrap" style="vertical-align:top;">Time and date the agent logged in to the session.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Logout Time</td><td class="slds-cell-wrap" style="vertical-align:top;">Time and date the agent logged out of the session.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Time Idle</td><td class="slds-cell-wrap" style="vertical-align:top;">Total amount of time in seconds an agent was not engaged in chats during a session. The following formula indicates how an agent’s idle time is calculated: (Time Spent Online + Time Spent Away) - Time Spent in Chats = Time Idle.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Time Spent at Capacity</td><td class="slds-cell-wrap" style="vertical-align:top;">Total amount of time in seconds in which an agent’s queue was full.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Time Spent Away</td><td class="slds-cell-wrap" style="vertical-align:top;">Total amount of time in seconds an agent spent in “Away” status.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Time Spent in Chats</td><td class="slds-cell-wrap" style="vertical-align:top;">Total amount of time in seconds an agent spent engaged in chats.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Time Spent Online</td><td class="slds-cell-wrap" style="vertical-align:top;">Total amount of time in seconds an agent spent online.</td></tr></tbody></table>