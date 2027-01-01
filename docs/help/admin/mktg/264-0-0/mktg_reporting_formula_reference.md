---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66202de1931d9eb9c42b2ffea1a2fdc8943c0b6b0e9622127aba9b85941e03bb
title: Metrics Formulas for Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_reporting_formula_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_reporting_formula_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb3647bb210fbb491b6b8a482a36f19a31bb57f75baea37c2d5b50404b01ac2a
description: Learn how Marketing Cloud Next calculates the metrics in its reports and dashboards, so you can interpret results and reconcile them with your engagement data. Metrics are grouped by channel, and the metrics available depend on the report location.
products:
  - Marketing
release: "264"
---
# Metrics Formulas for Marketing Cloud Next

Learn how Marketing Cloud Next calculates the metrics in its reports and dashboards, so you can interpret results and reconcile them with your engagement data. Metrics are grouped by channel, and the metrics available depend on the report location.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

Metric tables cover these channels and engagement types:

- Email
- Landing pages and forms
- Mobile in-app
- Mobile push
- RCS
- SMS
- Tracked external websites
- WhatsApp

## Aggregate Metrics

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:15%">
          <col style="width:25%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e97">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e100">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e103">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e106">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e97 ">Total Activities</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e100 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e103 ">The total number of clicks, opens, reads, and replies across various marketing
              channels.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e106 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_o1c_lhb_xcc"><a name="mktg_reporting_formula_reference__codeblock_o1c_lhb_xcc"><!-- --></a><code>SUM(Email Clicks, Email Opens, SMS Clicks, WhatsApp Reads, SMS Route, SMS Unknown, WhatsApp Inbound, WhatsApp Others)</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Email Metrics

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:15%">
          <col style="width:25%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e157">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e160">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e163">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e166">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e157 ">Email Bounce Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e160 ">Analytics and Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e163 ">The percentage of sent emails that result in a bounce.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e166 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_jwv_z2b_xcc"><a name="mktg_reporting_formula_reference__codeblock_jwv_z2b_xcc"><!-- --></a><code>SUM(All EmailEngagement Records with ChannelAction = "BOUNCE" AND EngagementChannelType = "EMAIL") / SUM(All EmailEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "SENT" AND EngagementChannelType = "EMAIL")</code></pre>
              <p style="margin-bottom:0;">Analytics reports count all bounces regardless of whether they’re unique.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e157 ">Email Bounces</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e160 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e163 ">The total number of hard and soft bounces related to an email.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e166 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_ewr_z2b_xcc"><a name="mktg_reporting_formula_reference__codeblock_ewr_z2b_xcc"><!-- --></a><code>SUM(All EmailEngagement Records with ChannelAction = "BOUNCE" AND EngagementChannelType = "EMAIL")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e157 ">Email Clicks</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e160 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e163 ">The total number of times a link was clicked in an email.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e166 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_ahn_z2b_xcc"><a name="mktg_reporting_formula_reference__codeblock_ahn_z2b_xcc"><!-- --></a><code>SUM(All EmailEngagement Records with ChannelAction = "CLICK" AND EngagementChannelType = "EMAIL")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e157 ">Email Click Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e160 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e163 ">The percentage of sent emails that result in a click.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e166 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_s13_z2b_xcc"><a name="mktg_reporting_formula_reference__codeblock_s13_z2b_xcc"><!-- --></a><code>SUM(All UNIQUE EmailEngagement Records with ChannelAction = "CLICK" AND EngagementChannelType = "EMAIL") / (SUM(All EmailEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "SENT" AND EngagementChannelType = "EMAIL") - SUM(All EmailEngagement Records with ChannelAction = "BOUNCE" AND EngagementChannelType = "EMAIL"))</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e157 ">Email Click-Through Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e160 ">Analytics and Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e163 ">The percentage of opened emails that result in a click.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e166 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_nnb_z2b_xcc"><a name="mktg_reporting_formula_reference__codeblock_nnb_z2b_xcc"><!-- --></a><code>SUM(All UNIQUE EmailEngagement Records with ChannelAction = "CLICK" AND EngagementChannelType = "EMAIL") / SUM(All UNIQUE EmailEngagement Records with ChannelAction = "OPEN" AND EngagementChannelType = "EMAIL") </code></pre>
              <p style="margin-bottom:0;"><span>Data 360</span> reports count all clicks, regardless of whether
                they’re unique.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e157 ">Email Deliveries</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e160 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e163 ">The total number of successfully delivered emails.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e166 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_ddy_dbb_xcc"><a name="mktg_reporting_formula_reference__codeblock_ddy_dbb_xcc"><!-- --></a><code>SUM(All EmailEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "SENT" AND EngagementChannelType = "EMAIL") - SUM(All EmailEngagement Records with ChannelAction = "BOUNCE" AND EngagementChannelType = "EMAIL")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e157 ">Email Delivery Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e160 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e163 ">The percentage of sent emails that result in a successful delivery.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e166 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_edy_dbb_xcc"><a name="mktg_reporting_formula_reference__codeblock_edy_dbb_xcc"><!-- --></a><code>(SUM(All EmailEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "SENT" AND EngagementChannelType = "EMAIL") - SUM(All EmailEngagement Records with ChannelAction = "BOUNCE" AND EngagementChannelType = "EMAIL")) / SUM(All EmailEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "SENT" AND EngagementChannelType = "EMAIL")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e157 ">Email Opens</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e160 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e163 ">The total number of times an email was opened.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e166 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_fdy_dbb_xcc"><a name="mktg_reporting_formula_reference__codeblock_fdy_dbb_xcc"><!-- --></a><code>SUM(All EmailEngagement Records with ChannelAction = "OPEN" AND EngagementChannelType = "EMAIL")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e157 ">Email Open Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e160 ">Analytics and Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e163 ">The percentage of sent emails that result in an open.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e166 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_gdy_dbb_xcc"><a name="mktg_reporting_formula_reference__codeblock_gdy_dbb_xcc"><!-- --></a><code>SUM(All UNIQUE EmailEngagement Records with ChannelAction = "OPEN" AND EngagementChannelType = "EMAIL") / (SUM(All EmailEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "SENT" AND EngagementChannelType = "EMAIL") - SUM(All EmailEngagement Records with ChannelAction = "BOUNCE" AND EngagementChannelType = "EMAIL"))</code></pre>
              <p style="margin-bottom:0;"><span>Data 360</span> reports count all opens regardless of whether
                they’re unique.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e157 ">Email Opt-Out Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e160 ">Analytics and Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e163 ">The percentage of sent emails that result in an unsubscribe.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e166 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_hdy_dbb_xcc"><a name="mktg_reporting_formula_reference__codeblock_hdy_dbb_xcc"><!-- --></a><code>SUM(All UNIQUE EmailEngagement Records with ChannelAction = "UNSUBSCRIBE" AND EngagementChannelType = "EMAIL") / (SUM(All EmailEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "SENT" AND EngagementChannelType = "EMAIL") - SUM(All EmailEngagement Records with ChannelAction = "BOUNCE" AND EngagementChannelType = "EMAIL"))</code></pre>
              <p style="margin-bottom:0;">Analytics reports count all opt-out actions regardless of whether they’re
                unique.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e157 ">Email Sends</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e160 ">Analytics and Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e163 ">The total number of emails sent.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e166 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_f3f_1gb_xcc"><a name="mktg_reporting_formula_reference__codeblock_f3f_1gb_xcc"><!-- --></a><code>SUM(All EmailEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "SENT" AND EngagementChannelType = "EMAIL")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e157 ">Email Failed to Send</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e160 ">Analytics and Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e163 ">The total number of emails that failed to send.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e166 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_eht_hpw_k2c"><a name="mktg_reporting_formula_reference__codeblock_eht_hpw_k2c"><!-- --></a><code>SUM(All EmailEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "NOT_SENT" AND EngagementChannelType = "EMAIL")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e157 ">Email Unsubscribes</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e160 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e163 ">The total number of unsubscribes related to an email.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e166 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_dpk_1gb_xcc"><a name="mktg_reporting_formula_reference__codeblock_dpk_1gb_xcc"><!-- --></a><code>SUM(All EmailEngagement Records with ChannelAction = "UNSUBSCRIBE" AND EngagementChannelType = "EMAIL")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e157 ">Email Hard Bounce Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e160 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e163 ">The percentage of sent emails that are classified as a hard bounce.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e166 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All EmailEngagement Records with ChannelAction = "BOUNCE" AND BounceType = "HARD" AND EngagementChannelType = "EMAIL") / SUM(All EmailEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "SENT" AND EngagementChannelType = "EMAIL")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e157 ">Email Soft Bounce Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e160 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e163 ">The percentage of sent emails that are classified as a soft bounce.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e166 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All EmailEngagement Records with ChannelAction = "BOUNCE" AND BounceType = "SOFT" AND EngagementChannelType = "EMAIL") / SUM(All EmailEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "SENT" AND EngagementChannelType = "EMAIL")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e157 ">Email Variation Unique Clicks</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e160 ">Content Performance dashboard</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e163 ">The total number of unique clicks for dynamic content in campaign emails.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e166 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_ehj_ylz_z2c"><a name="mktg_reporting_formula_reference__codeblock_ehj_ylz_z2c"><!-- --></a><code>SUM(All UNIQUE EmailEngagement Records with ChannelAction = "CLICK" AND EngagementChannelType = "EMAIL") GROUPED by PersonalizationContentId and PersonalizationDecisionId</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e157 ">Email Total Failed Activities</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e160 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e163 ">The total number of emails that failed, bounced, or resulted in
              opt-outs.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e166 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(Email Failed to Send, Email Bounces, Email Unsubscribes)</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Landing Page and Form Metrics

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:15%">
          <col style="width:25%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e523">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e526">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e529">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e532">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e523 ">Form Submissions</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e526 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e529 ">The total number of submissions related to a form on a landing page.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e532 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_ud2_hbb_xcc"><a name="mktg_reporting_formula_reference__codeblock_ud2_hbb_xcc"><!-- --></a><code>SUM(All WebsiteEngagement Records with ChannelAction = "form-submit" AND EngagementChannelType = "Web")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e523 ">Form Submission Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e526 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e529 ">The percentage of landing page views that result in a form submission.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e532 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_vd2_hbb_xcc"><a name="mktg_reporting_formula_reference__codeblock_vd2_hbb_xcc"><!-- --></a><code>SUM(All WebsiteEngagement Records with ChannelAction = "form-submit" AND EngagementChannelType = "Web") / SUM(All WebsiteEngagement Records with ChannelAction = "page-view" AND EngagementChannelType = "Web")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e523 ">Page Click Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e526 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e529 ">The percentage of landing page views that result in a click engagement.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e532 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_wd2_hbb_xcc"><a name="mktg_reporting_formula_reference__codeblock_wd2_hbb_xcc"><!-- --></a><code>SUM(All WebsiteEngagement Records with ChannelAction = "anchor-click" OR ChannelAction = "button-click" AND EngagementChannelType = "Web") / (SUM(All UNIQUE WebsiteEngagement Records with ChannelAction = "page-view" AND EngagementChannelType = "Web")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e523 ">Page Clicks</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e526 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e529 ">The total number of clicks on a landing page.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e532 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_xd2_hbb_xcc"><a name="mktg_reporting_formula_reference__codeblock_xd2_hbb_xcc"><!-- --></a><code>SUM(All WebsiteEngagement Records with ChannelAction = "anchor-click" OR ChannelAction = "button-click" AND EngagementChannelType = "Web")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e523 ">Page Views</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e526 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e529 ">The total number of page views for a landing page.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e532 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_kdg_3cb_xcc"><a name="mktg_reporting_formula_reference__codeblock_kdg_3cb_xcc"><!-- --></a><code>SUM(All WebsiteEngagement Records with ChannelAction = "page-view" AND EngagementChannelType = "Web")</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Mobile In-App Metrics

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:15%">
          <col style="width:25%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e656">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e659">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e662">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e665">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e656 ">In-App Sends</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e659 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e662 ">The total number of in-app messages sent.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e665 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>UNIQUE COUNT (All EngagementId where EngagementChannelType = "IN APP NOTIFICATION"
EngagementChannelAction = "SEND_STATUS" AND SendStatus = "SENT" group by IndividualId, BulkMessageId)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e656 ">In-App Displays</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e659 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e662 ">The total number of in-app messages displayed.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e665 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>UNIQUE COUNT (All EngagementId where EngagementChannelType = "IN APP NOTIFICATION"
EngagementChannelAction = "DISPLAY" group by IndividualId, BulkMessageId)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e656 ">In-App Dismissals</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e659 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e662 ">The total number of in-app messages that were dismissed.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e665 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>UNIQUE COUNT (All EngagementId where EngagementChannelType = "IN APP NOTIFICATION"
EngagementChannelAction = "DISMISS" group by IndividualId, BulkMessageId)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e656 ">In-App CTA (Call to Action) Button Clicks</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e659 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e662 ">The number of times users selected a specific call-to-action button in an
              in-app message.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e665 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>UNIQUE COUNT (All EngagementId where EngagementChannelType = "IN APP NOTIFICATION"
EngagementChannelAction = "BUTTON_CLICK" group by IndividualId, BulkMessageId)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e656 ">In-App Downloads</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e659 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e662 ">The total number of in-app messages that resulted in a successful
              download.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e665 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>UNIQUE COUNT (All EngagementId where EngagementChannelType = "IN APP NOTIFICATION"
EngagementChannelAction = "RECEIVED" group by IndividualId, BulkMessageId)</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Mobile Push Metrics

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:15%">
          <col style="width:25%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e788">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e791">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e794">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e797">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e788 ">Push Bounce Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e791 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e794 ">The percentage of push notifications that resulted in a bounce.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e797 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>(Push Bounces) / (Push Sends)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e788 ">Push Bounces</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e791 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e794 ">The total number of push notifications that resulted in a bounce.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e797 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All MobileApplicationEngagement Records with EngagementChannelType = "PUSH NOTIFICATION" AND EngagementChannelAction = "BOUNCE")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e788 ">Push Deliverability Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e791 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e794 ">The percentage of push notification send attempts that result in a successful delivery.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e797 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_j5f_zdy_whc"><a name="mktg_reporting_formula_reference__codeblock_j5f_zdy_whc"><!-- --></a><code>SUM(All MobileApplicationEngagement Records with EngagementChannelType = "PUSH NOTIFICATION" AND EngagementChannelAction = "DELIVERED") / (Push Send Attempts)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e788 ">Push Deliveries</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e791 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e794 ">The total number of push notifications that were delivered.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e797 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All MobileApplicationEngagement Records with EngagementChannelType = "PUSH NOTIFICATION" AND EngagementChannelAction = "DELIVERED")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e788 ">Push Not Sent</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e791 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e794 ">The total number of push notifications that were not sent.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e797 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All MobileApplicationEngagement Records with EngagementChannelType = "PUSH NOTIFICATION" AND EngagementChannelAction = "SEND_STATUS" AND MessageRecipientSendStatus = "NOT_SENT")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e788 ">Push Open Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e791 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e794 ">The percentage of delivered push notifications that result in an open.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e797 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>(Push Opens) / (Push Deliveries)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e788 ">Push Opens</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e791 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e794 ">The total number of push notifications that were opened.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e797 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All MobileApplicationEngagement Records with EngagementChannelType = "PUSH NOTIFICATION" AND EngagementChannelAction = "OPEN")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e788 ">Push Send Attempts</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e791 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e794 ">The total number of push notification send attempts, including sent and unsent push notifications.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e797 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(Push Sends, Push Not Sent)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e788 ">Push Sends</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e791 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e794 ">The total number of push notifications sent.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e797 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All MobileApplicationEngagement Records with EngagementChannelType = "PUSH NOTIFICATION" AND EngagementChannelAction = "SEND_STATUS" AND MessageRecipientSendStatus = "SENT")</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## RCS Metrics

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:15%">
          <col style="width:25%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e993">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e996">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e999">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e1002">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e993 ">RCS Deliveries</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e996 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e999 ">The total number of RCS messages delivered.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1002 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All MessageEngagement Records with ChannelAction = "DR" AND EngagementChannelType = "RCS" AND EngagementNotes = "EINSTEIN1_MARKETING" AND (SendStatus = "DELIVERED" OR SendStatus = "READ"))</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e993 ">RCS Delivery Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e996 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e999 ">The percentage of sent RCS messages that result in a successful
              delivery.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1002 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>(SUM(All MessageEngagement Records with ChannelAction = "DELIVERED" AND EngagementChannelType = "RCS") + SUM(All MessageEngagement Records with ChannelAction = "READ" without a Matching MessageEngagement Record on MessageID with ChannelAction = "DELIVERED" AND EngagementChannelType = "RCS")) / SUM(All MessageEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "SENT" AND EngagementChannelType = "RCS")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e993 ">RCS Failed Deliveries</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e996 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e999 ">The total number of failed deliveries related to an RCS message.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1002 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All MessageEngagement Records with SendStatus = "FAILED" AND ChannelAction = "DR" AND EngagementChannelType = "RCS" AND EngagementNotes = "EINSTEIN1_MARKETING")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e993 ">RCS Failure Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e996 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e999 ">The percentage of sent RCS messages that result in a failed delivery.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1002 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>RCS Failed Deliveries / (RCS Sends + RCS Not Sent)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e993 ">RCS Inbound Replies</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e996 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e999 ">The total number of recipient replies related to an RCS message, including
              subscribe, unsubscribe, and help keywords.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1002 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All MessageEngagement Records with ChannelAction = "INBOUND" AND EngagementChannelType = "RCS" AND EngagementNotes = "EINSTEIN1_MARKETING") + SUM(All MessageEngagement Records with (ChannelAction = "UNSUBSCRIBE" OR ChannelAction = "SUBSCRIBE" OR ChannelAction = " HELP") AND EngagementChannelType = "RCS")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e993 ">RCS Not Sent</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e996 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e999 ">The total number of RCS messages that weren’t sent.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1002 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All MessageEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "NOT_SENT" AND EngagementNotes = "EINSTEIN1_MARKETING" AND EngagementChannelType = "RCS")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e993 ">RCS Open Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e996 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e999 ">The percentage of delivered RCS messages that result in a read.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1002 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All MessageEngagement Records with ChannelAction = "DR" AND SendStatus = "READ" AND EngagementChannelType = "RCS" AND EngagementNotes = "EINSTEIN1_MARKETING") / UNIQUE COUNT((All MessageEngagement Records with ChannelAction = "DR" AND (SendStatus = "DELIVERED" OR SendStatus = "READ")) AND EngagementChannelType = "RCS" AND EngagementNotes = "EINSTEIN1_MARKETING" by IndividualId and BulkMessageId)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e993 ">RCS Opt-Out Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e996 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e999 ">The percentage of delivered RCS messages that result in an
              unsubscribe.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1002 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All UNIQUE MessageEngagement Records with ChannelAction = "UNSUBSCRIBE" AND EngagementChannelType = "RCS")/ UNIQUE COUNT((All MessageEngagement Records with ChannelAction = "DR" AND (SendStatus = "SENT" OR SendStatus = "DELIVERED" OR SendStatus = "READ")) AND EngagementChannelType = "RCS" by IndividualId and BulkMessageId)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e993 ">RCS Reads</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e996 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e999 ">The total number of RCS messages that result in a read.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1002 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All MessageEngagement Records with ChannelAction = "DR" AND SendStatus = "READ" AND EngagementChannelType = "RCS" AND EngagementNotes = "EINSTEIN1_MARKETING")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e993 ">RCS Response Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e996 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e999 ">The percentage of delivered RCS messages that result in a reply.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1002 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All UNIQUE MessageEngagement Records with ChannelAction = "INBOUND" AND EngagementChannelType = "RCS" AND EngagementNotes = "EINSTEIN1_MARKETING") + SUM(All UNIQUE MessageEngagement Records with (ChannelAction = "UNSUBSCRIBE" OR ChannelAction = "SUBSCRIBE" OR ChannelAction = "HELP") AND EngagementChannelType = "RCS") / Total RCS Deliveries</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e993 ">RCS Sends</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e996 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e999 ">The total number of RCS messages sent.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1002 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All MessageEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "SENT" AND EngagementNotes = "EINSTEIN1_MARKETING" AND EngagementChannelType = "RCS")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e993 ">RCS Unsubscribes</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e996 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e999 ">The total number of unsubscribes related to an RCS message.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1002 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All MessageEngagement Records with ChannelAction = "UNSUBSCRIBE" AND EngagementChannelType = "RCS")</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## SMS Metrics

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:15%">
          <col style="width:25%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e1253">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e1256">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e1259">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e1262">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1253 ">SMS Clicks</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1256 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1259 ">The total number of clicks related to an SMS message.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1262 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_ldl_ggb_xcc"><a name="mktg_reporting_formula_reference__codeblock_ldl_ggb_xcc"><!-- --></a><code>SUM(All MessageEngagement Records with ChannelAction = "CLICK" AND EngagementChannelType = "SMS")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1253 ">SMS Click Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1256 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1259 ">The percentage of delivered SMS messages that result in a click.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1262 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_tp4_ggb_xcc"><a name="mktg_reporting_formula_reference__codeblock_tp4_ggb_xcc"><!-- --></a><code>SUM(All UNIQUE MessageEngagement Records with ChannelAction = "CLICK" AND EngagementChannelType = "SMS") / SUM(All MessageEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "DELIVERED" AND EngagementChannelType = "SMS")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1253 ">SMS Conversation Forwards</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1256 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1259 ">
              <p>The total number of SMS messages that are transferred to a conversation.</p>
              <p style="margin-bottom:0;">SMS Conversation Forwards work only when Service Cloud is set up.</p>
            </td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1262 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_lmt_ggb_xcc"><a name="mktg_reporting_formula_reference__codeblock_lmt_ggb_xcc"><!-- --></a><code>SUM(All MessageEngagement Records with ChannelAction = "ROUTE" AND SendClassification = "TRANSFER" AND EngagementChannelType = "SMS")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1253 ">SMS Deliveries</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1256 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1259 ">The total number of delivered SMS messages.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1262 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_tjg_ggb_xcc"><a name="mktg_reporting_formula_reference__codeblock_tjg_ggb_xcc"><!-- --></a><code>SUM(All MessageEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "DELIVERED" AND EngagementChannelType = "SMS")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1253 ">SMS Delivery Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1256 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1259 ">The percentage of sent SMS messages that are successfully delivered.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1262 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_zcc_ggb_xcc"><a name="mktg_reporting_formula_reference__codeblock_zcc_ggb_xcc"><!-- --></a><code>UNIQUE COUNT(All MessageEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "DELIVERED" AND EngagementChannelType = "SMS") / SUM(All MessageEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "SENT" AND EngagementChannelType = "SMS")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1253 ">SMS Failed Deliveries</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1256 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1259 ">The total number of SMS messages that failed to send.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1262 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_ch5_2bb_xcc"><a name="mktg_reporting_formula_reference__codeblock_ch5_2bb_xcc"><!-- --></a><code>SUM(All MessageEngagement Records with ChannelAction = "UNDELIVERED" AND EngagementChannelType = "SMS")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1253 ">SMS Failure Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1256 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1259 ">The percentage of sent SMS messages that result in a failed delivery.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1262 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_dh5_2bb_xcc"><a name="mktg_reporting_formula_reference__codeblock_dh5_2bb_xcc"><!-- --></a><code>SUM(All MessageEngagement Records with ChannelAction = "UNDELIVERED" AND EngagementChannelType = "SMS") / SUM(All MessageEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "SENT" AND EngagementChannelType = "SMS")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1253 ">SMS Inbound Replies</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1256 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1259 ">The total number of replies to an SMS message, excluding unsubscribes.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1262 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_eh5_2bb_xcc"><a name="mktg_reporting_formula_reference__codeblock_eh5_2bb_xcc"><!-- --></a><code>SUM(All MessageEngagement Records where ChannelAction = "ROUTE" AND SendClassification != "TRANSFER" AND EngagementChannelType = "SMS") + SUM(All MessageEngagement Records where ChannelAction = "UNKNOWN_KEYWORD" AND EngagementChannelType = "SMS")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1253 ">SMS Opt-Out Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1256 ">Analytics and Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1259 ">The percentage of delivered SMS messages that result in an unsubscribe.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1262 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_fh5_2bb_xcc"><a name="mktg_reporting_formula_reference__codeblock_fh5_2bb_xcc"><!-- --></a><code>UNIQUE COUNT(All MessageEngagement Records with ChannelAction = "UNSUBSCRIBE" AND EngagementChannelType = "SMS")/ UNIQUE COUNT(All MessageEngagement Records with ChannelAction = "DELIVERED" AND EngagementChannelType = "SMS")</code></pre>
              <p style="margin-bottom:0;">Analytics reports count all opt-outs regardless of whether they’re unique.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1253 ">SMS Response Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1256 ">Analytics and Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1259 ">The percentage of delivered SMS messages that result in a reply.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1262 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_agl_2gb_xcc"><a name="mktg_reporting_formula_reference__codeblock_agl_2gb_xcc"><!-- --></a><code>SMS Inbound Replies/UNIQUE COUNT(All MessageEngagement Records with ChannelAction = "DELIVERED" AND EngagementChannelType = "SMS")</code></pre>
              <p style="margin-bottom:0;">In Analytics reports, this metric is called Inbound Rate.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1253 ">SMS Sends</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1256 ">Analytics and Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1259 ">The total number of SMS messages sent.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1262 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_kwn_fgb_xcc"><a name="mktg_reporting_formula_reference__codeblock_kwn_fgb_xcc"><!-- --></a><code>SUM(All MessageEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "SENT" AND EngagementChannelType = "SMS")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1253 ">SMS Unsubscribes</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1256 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1259 ">The total number of unsubscribes related to an SMS message.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1262 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_nbv_fgb_xcc"><a name="mktg_reporting_formula_reference__codeblock_nbv_fgb_xcc"><!-- --></a><code>SUM(All MessageEngagement Records with ChannelAction = "UNSUBSCRIBE" AND EngagementChannelType = "SMS")</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Tracked External Website Metrics

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:15%">
          <col style="width:25%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e1525">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e1528">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e1531">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e1534">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1525 ">Page Click Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1528 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1531 ">The percentage of landing page views that result in a click engagement.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1534 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All WebsiteEngagement Records with ChannelAction = "anchor-click" OR ChannelAction = "button-click" AND EngagementChannelType = "Web") / (SUM(All UNIQUE WebsiteEngagement Records with ChannelAction = "page-view" AND EngagementChannelType = "Web")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1525 ">Page Clicks</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1528 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1531 ">The total number of clicks on a landing page.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1534 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All WebsiteEngagement Records with ChannelAction = "anchor-click" OR ChannelAction = "button-click" AND EngagementChannelType = "Web")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1525 ">Page Views</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1528 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1531 ">The total number of page views for a landing page.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1534 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All WebsiteEngagement Records with ChannelAction = "page-view" AND EngagementChannelType = "Web")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1525 ">Tracked Link Click</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1528 ">Tracked link content record</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1531 ">The total number of tracked link clicks.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1534 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All WebsiteEngagement Records with EngagementChannelAction = "tracked-link-click" AND EngagementChannelType = "Web")</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## WhatsApp Metrics

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:15%">
          <col style="width:25%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e1639">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e1642">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e1645">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12844e1648">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1639 ">WhatsApp Conversation Forwards</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1642 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1645 ">
              <p>The total number of WhatsApp messages transferred to a conversation.</p>
              <p style="margin-bottom:0;">WhatsApp Conversation Forwards work only when Service Cloud is set up.</p>
            </td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1648 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_mpq_1s4_sdc"><a name="mktg_reporting_formula_reference__codeblock_mpq_1s4_sdc"><!-- --></a><code>SUM(All MessageEngagement Records with ChannelAction = "ROUTE" AND SendClassification = "TRANSFER" AND EngagementChannelType = "WHATSAPP" AND (EngagementNotes = "EINSTEIN1_MARKETING" OR EngagementNotes = "MARKETING_CLOUD_ENGAGEMENT"))</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1639 ">WhatsApp Click Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1642 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1645 ">The percentage of delivered messages that result in the recipient clicking a
              link in the message.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1648 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All UNIQUE MessageEngagement Records with ChannelAction = "CLICK" AND EngagementChannelType = "WHATSAPP") / UNIQUE COUNT((All MessageEngagement Records with ChannelAction = "DR" AND (SendStatus = "SENT" OR SendStatus = "DELIVERED" OR SendStatus = "READ")) AND EngagementChannelType = "WHATSAPP" AND (EngagementNotes = "EINSTEIN1_MARKETING" OR EngagementNotes = "MARKETING_CLOUD_ENGAGEMENT"))</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1639 ">WhatsApp Deliveries</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1642 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1645 ">The total number of WhatsApp messages delivered.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1648 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_npq_1s4_sdc"><a name="mktg_reporting_formula_reference__codeblock_npq_1s4_sdc"><!-- --></a><code>SUM(All MessageEngagement Records with ChannelAction = "DR" AND EngagementChannelType = "WHATSAPP" AND (EngagementNotes = "EINSTEIN1_MARKETING" OR EngagementNotes = "MARKETING_CLOUD_ENGAGEMENT") AND (SendStatus = "SENT" OR SendStatus = "DELIVERED" OR SendStatus = "READ"))</code></pre>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_hfd_dt4_sdc"><a name="mktg_reporting_formula_reference__codeblock_hfd_dt4_sdc"><!-- --></a><code>Total WhatsApp Deliveries = Total WhatsApp marked as sent + Total WhatsApp marked as Delivered (without a matching sent record) + Total WhatsApp marked as Read (without a matching Delivered/sent record)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1639 ">WhatsApp Delivery Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1642 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1645 ">The percentage of sent WhatsApp messages that result in a successful delivery.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1648 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_opq_1s4_sdc"><a name="mktg_reporting_formula_reference__codeblock_opq_1s4_sdc"><!-- --></a><code>(SUM(All MessageEngagement Records with ChannelAction = "DELIVERED" AND EngagementChannelType = "WHATSAPP") + SUM(All MessageEngagement Records with ChannelAction = "READ" without a Matching MessageEngagement Record on MessageID with ChannelAction = "DELIVERED" AND EngagementChannelType = "WHATSAPP")) / SUM(All MessageEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "SENT" AND EngagementChannelType = "WHATSAPP")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1639 ">WhatsApp Failed Deliveries</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1642 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1645 ">The total number of failed deliveries related to a WhatsApp message.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1648 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_ppq_1s4_sdc"><a name="mktg_reporting_formula_reference__codeblock_ppq_1s4_sdc"><!-- --></a><code>SUM(All MessageEngagement Records with (SendStatus = "FAILED" AND ChannelAction = "DR") OR (SendStatus = "NOT_SENT" AND ChannelAction = "SEND_STATUS") AND EngagementChannelType = "WHATSAPP" AND (EngagementNotes = "EINSTEIN1_MARKETING" OR EngagementNotes = "MARKETING_CLOUD_ENGAGEMENT"))</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1639 ">WhatsApp Failure Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1642 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1645 ">The percentage of sent WhatsApp messages that result in a failed
              delivery.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1648 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_qpq_1s4_sdc"><a name="mktg_reporting_formula_reference__codeblock_qpq_1s4_sdc"><!-- --></a><code>WhatsApp Failed Deliveries / SUM(All MessageEngagement Records with ChannelAction = "SEND_STATUS" AND (SendStatus = "SENT" OR SendStatus = "NOT_SENT") AND EngagementChannelType = "WHATSAPP" AND (EngagementNotes = "EINSTEIN1_MARKETING" OR EngagementNotes = "MARKETING_CLOUD_ENGAGEMENT"))</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1639 ">WhatsApp Inbound Replies</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1642 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1645 ">The total number of recipient replies related to a WhatsApp message.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1648 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_fx4_2y4_sdc"><a name="mktg_reporting_formula_reference__codeblock_fx4_2y4_sdc"><!-- --></a><code>SUM(All MessageEngagement Records with ChannelAction = "INBOUND" AND EngagementChannelType = "WHATSAPP" AND (EngagementNotes = "EINSTEIN1_MARKETING" OR EngagementNotes = "MARKETING_CLOUD_ENGAGEMENT")) + SUM(All MessageEngagement Records with (ChannelAction = "UNSUBSCRIBE" OR ChannelAction = "SUBSCRIBE" OR ChannelAction = " HELP") AND EngagementChannelType = "WHATSAPP")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1639 ">WhatsApp Open Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1642 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1645 ">&nbsp;</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1648 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(All MessageEngagement Records with ChannelAction = "DR" AND SendStatus = "READ" AND EngagementChannelType = "WHATSAPP" AND (EngagementNotes = "EINSTEIN1_MARKETING" OR EngagementNotes = "MARKETING_CLOUD_ENGAGEMENT")) / UNIQUE COUNT((All MessageEngagement Records with ChannelAction = "DR" AND (SendStatus = "SENT" OR SendStatus = "DELIVERED" OR SendStatus = "READ")) AND EngagementChannelType = "WHATSAPP" AND (EngagementNotes = "EINSTEIN1_MARKETING" OR EngagementNotes = "MARKETING_CLOUD_ENGAGEMENT"))</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1639 ">WhatsApp Opt-Out Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1642 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1645 ">The percentage of delivered WhatsApp messages that result in an
              unsubscribe.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1648 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_qf5_2y4_sdc"><a name="mktg_reporting_formula_reference__codeblock_qf5_2y4_sdc"><!-- --></a><code>SUM(All UNIQUE MessageEngagement Records with ChannelAction = "UNSUBSCRIBE" AND EngagementChannelType = "WHATSAPP")/ UNIQUE COUNT((All MessageEngagement Records with ChannelAction = "DR" AND (SendStatus = "SENT" OR SendStatus = "DELIVERED" OR SendStatus = "READ")) AND EngagementChannelType = "WHATSAPP" by IndividualId and BulkMessageId)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1639 ">WhatsApp Reads</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1642 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1645 ">The total number of WhatsApp messages that result in a read.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1648 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_vzz_dy4_sdc"><a name="mktg_reporting_formula_reference__codeblock_vzz_dy4_sdc"><!-- --></a><code>SUM(All MessageEngagement Records with ChannelAction = "DR" AND SendStatus = "READ" AND EngagementChannelType = "WHATSAPP" AND (EngagementNotes = "EINSTEIN1_MARKETING" OR EngagementNotes = "MARKETING_CLOUD_ENGAGEMENT"))</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1639 ">WhatsApp Response Rate</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1642 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1645 ">The percentage of delivered WhatsApp messages that result in a reply.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1648 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_kqs_dy4_sdc"><a name="mktg_reporting_formula_reference__codeblock_kqs_dy4_sdc"><!-- --></a><code>SUM(All UNIQUE MessageEngagement Records with ChannelAction = "INBOUND" AND EngagementChannelType = "WHATSAPP" AND EngagementNotes = "EINSTEIN1_MARKETING") + SUM(All UNIQUE MessageEngagement Records with (ChannelAction = "UNSUBSCRIBE" OR ChannelAction = "SUBSCRIBE" OR ChannelAction = "HELP") AND EngagementChannelType = "WHATSAPP") / Total WhatsApp Deliveries</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1639 ">WhatsApp Sends</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1642 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1645 ">The total number of WhatsApp messages sent.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1648 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_trm_dy4_sdc"><a name="mktg_reporting_formula_reference__codeblock_trm_dy4_sdc"><!-- --></a><code>SUM(All MessageEngagement Records with ChannelAction = "SEND_STATUS" AND SendStatus = "SENT" AND (EngagementNotes = "EINSTEIN1_MARKETING" OR EngagementNotes = "MARKETING_CLOUD_ENGAGEMENT") AND EngagementChannelType = "WHATSAPP")</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1639 ">WhatsApp Unsubscribes</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1642 ">Marketing Performance Intelligence reports and dashboards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1645 ">The total number of unsubscribes related to a WhatsApp message.</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d12844e1648 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="mktg_reporting_formula_reference__codeblock_kfq_zx4_sdc"><a name="mktg_reporting_formula_reference__codeblock_kfq_zx4_sdc"><!-- --></a><code>SUM(All MessageEngagement Records with ChannelAction = "UNSUBSCRIBE" AND EngagementChannelType = "WHATSAPP")</code></pre>
            </td>

          </tr>
        </tbody>
      </table>