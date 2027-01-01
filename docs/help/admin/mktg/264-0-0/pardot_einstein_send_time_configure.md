---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea13b69605c3e1f3e1c8d3cb227d9fbddc106f25fe88a368b76c01b7a71a2834
title: Send an Einstein Optimized Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_einstein_send_time_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_send_time_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef0942cedc3d89915bcdcab3d0951ee8cd4212b6f0deb05acbded87f72c67d9d
description: When you choose Einstein Optimized sending, select a time frame for sending emails. During that period, Einstein’s model evaluates the best time to send for each prospect and handles each delivery for you.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Send an Einstein Optimized Email

When you choose Einstein Optimized sending, select a time frame for sending emails. During that period, Einstein’s model evaluates the best time to send for each prospect and handles each delivery for you.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span> with Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111224e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111224e75 ">To send Einstein Optimized emails:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111224e75 ">
              <p>Manage Email Content </p>
              <p>AND</p>
              <p>Email Send to List</p>
              <p>AND</p>
              <p>View Lists</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">View
                Campaigns </p>
            </td>

          </tr>
        </tbody>
      </table>

Einstein Send Time Optimization isn’t available for classic emails in Account Engagement.

1. From the email content record, click **Send**.
2. Select **Einstein Optimized**.
3. Enter the time frame for sending optimized emails.
    1. Enter the date and time when you want sending to begin.
        
        It takes an hour for Einstein to identify the ideal sending times for each prospect. We recommend that you select a time that’s earlier than you want emails to begin arriving.
    2. Enter the number of hours, between 3 and 168, during which sending can take place.
4. Click **Schedule Send**.

Email reports for optimized emails are saved with other emails in Account Engagement Reports, but aren’t available until the email’s start time. To find them, open the Account Engagement Email tab and filter by Scheduled. The number of queued emails is available on the report. Click the value to see a list of prospects alongside the scheduled send times that Einstein recommended.