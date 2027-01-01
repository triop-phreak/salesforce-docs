---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c9da17a85926c949197c927d0450f3b2e81f305c671d58d96388f6381e96540
title: Failed Email Sends Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_failed_email_sends_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_failed_email_sends_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9589825c97d136f725c1b75f85691749b8d6efa45524016d518672505955d77b
description: The Failed Email Sends report helps you identify email send failures, such as those related to invalid email addresses or sender domains, missing content, or other reasons. It includes information about the related prospect, when the failure occurred, and why the email failed to send.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Failed Email Sends Report

The Failed Email Sends report helps you identify email send failures, such as those related to invalid email addresses or sender domains, missing content, or other reasons. It includes information about the related prospect, when the failure occurred, and why the email failed to send.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93699e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93699e56 ">To view the Failed Email Sends report:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93699e56 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

## View Failed Email Sends Report

Use the Failed Email Sends report to identify emails that failed to send and to understand why.

1. Open the Reports page.
    - In Account Engagement, select **Reports**.
    - In the Lightning app, select **Account Engagement Reports**.
2. Select **Marketing Assets** | **Emails** | **Failed Email Sends**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note

The Email Send Failures report can include emails that originated from an email template that you don’t have permission to view. In such a case, if you click such an email in the report, you’ll get an error and can’t access details.

## Available Metrics

The Failed Email Sends table displays this information.

 
| Field | Description |
| --- | --- |
| Prospect Name | The prospect’s first and last name |
| Email Address | The email address associated with the failed email |
| Email Name | Internal name of the email that failed to send |
| Failure Date/Time | The date and time the failure occurred |
| Email Template | The internal name of the associated email template, if available |
| Send Type | The type of email, such as web (list emails sent from the legacy builder or one-to-one emails), automated, builder (sent via enhanced email), or a specific integration email provider |
| Failure Reason | The reason the email failed to send, such as an invalid email address or missing content |
| Failure Details | Additional information about why the email failed to send |