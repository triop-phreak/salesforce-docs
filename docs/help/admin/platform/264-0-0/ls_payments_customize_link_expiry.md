---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7a22524dc70b76aca95071e7c916c01d76ab66e654a7766e1ad6c418a004ae5
title: Customize Payment Link Expiry
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_payments_customize_link_expiry.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_payments_customize_link_expiry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd6033267f3a5c948660130d3c9f82a6f053e451b0a50a29c2f82aa601792d8c
description: Set the number of minutes after which a payment link expires.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Customize Payment Link Expiry

Set the number of minutes after which a payment link expires.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44993e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44993e68 ">To customize payment link expiry:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44993e68 ">Customize Application </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note

By default, in addition to the time limit that you set, there’s an additional buffer time of 10 minutes.

1. From Setup, in the Quick Find box, enter Salesforce Scheduler Settings, and then select **Salesforce Scheduler Settings**.
2. In Payment Time Limit, set a payment expiration time in minutes. This field sets the number of minutes after which the payment link expires.
    
    If a payment exceeds this time, the payment can succeed but the appointment can still be canceled.