---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc8587ec23309e1dab7cb73282d843f81cf536f2a8c0c33f42e3883f9f09d5f2
title: Engagement History Dashboard Differences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_engagement_history_dashboard_differences.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_engagement_history_dashboard_differences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e82951238dc6128765645bcf6484a0a91e65232881c492f916901973b759762f
description: The Engagement History Dashboard is available on a few types of records, and shows slightly different information based on where it’s placed.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Engagement History Dashboard Differences

The Engagement History Dashboard is available on a few types of records, and shows slightly different information based on where it’s placed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong> (with API access), <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with <span>Account Engagement <strong>Growth</strong>, <strong>Plus</strong>, <strong>Advanced</strong>, or <strong>Premium</strong> Edition</span></td></tr></tbody></table>

Engagement History Dashboards have some similarities, such as availability and permissions. All the dashboards are based on valid, unfiltered visitor and prospect data. Data includes visitors that have a prospect ID, including archived prospects. But because the dashboards work on a variety of records, the filtering and widgets used on each dashboard type differ slightly.

The four types of dashboards are based on campaigns, opportunities, accounts, or leads and contacts. Each type has some basic filtering, which makes the dashboard relevant to the record that it appears on. From there, users can explore the data with more filters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108913e95">Dashboard Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108913e98">Available on</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108913e101">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108913e104">Widgets</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Dashboard Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d108913e95 ">Campaign dashboard</td>

          <td data-label="Available on" class="slds-cell-wrap" style="vertical-align:top;" headers="d108913e98 ">Campaign records</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d108913e101 ">Shows engagement activity on campaign assets filtered by the selected campaign
            record</td>

          <td data-label="Widgets" class="slds-cell-wrap" style="vertical-align:top;" headers="d108913e104 ">
            <p>Graph: Engagement Trends</p>
            <p style="margin-bottom:0;">Table: Engagement Detail</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Dashboard Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d108913e95 ">Account dashboard</td>

          <td data-label="Available on" class="slds-cell-wrap" style="vertical-align:top;" headers="d108913e98 ">Account records</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d108913e101 ">Shows campaign activity and active contacts filtered by the selected account
            record</td>

          <td data-label="Widgets" class="slds-cell-wrap" style="vertical-align:top;" headers="d108913e104 ">
            <p>Graphs: Campaign Activities, Engagement over Time, Most Active</p>
            <p style="margin-bottom:0;">Table: Engagement Detail</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Dashboard Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d108913e95 ">Lead/Contact dashboard</td>

          <td data-label="Available on" class="slds-cell-wrap" style="vertical-align:top;" headers="d108913e98 ">Lead, contact, and person account records</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d108913e101 ">Shows the person’s activity by campaign and asset filtered by the selected account
            record</td>

          <td data-label="Widgets" class="slds-cell-wrap" style="vertical-align:top;" headers="d108913e104 ">
            <p>Graphs: Activity Over Time, Engaged Campaigns, Engaged Content</p>
            <p style="margin-bottom:0;">Table: Engagement Detail</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Dashboard Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d108913e95 ">Opportunity dashboard</td>

          <td data-label="Available on" class="slds-cell-wrap" style="vertical-align:top;" headers="d108913e98 ">Opportunity records</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d108913e101 ">Shows engagement activity associated with contacts or person accounts that have an
            opportunity contact role. This dashboard is filtered by the selected opportunity record and
            its associated account</td>

          <td data-label="Widgets" class="slds-cell-wrap" style="vertical-align:top;" headers="d108913e104 ">
            <p>Graphs: Activity Timeline (Filter by Contact), Activity by Campaign</p>
            <p style="margin-bottom:0;">Table: Engagement Detail</p>
          </td>

        </tr>
      </tbody>
    </table>