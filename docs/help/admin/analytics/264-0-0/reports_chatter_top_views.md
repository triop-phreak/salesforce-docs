---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf8567064cff8daffa50d79e892d1f8e7d0844074ce661a68a883f1d0dc0ed58
title: Report on Chatter Top 100 Feed Item Views with Interaction Count Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_chatter_top_views.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_chatter_top_views.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 399dca73ab094ca766a525811950bbf1f63e3689d490a39d2894bcf53b53bfcf
description: Get a report on the top 100 feed item views in your organization or community with the primary object Interaction Count Report. Knowing the posts that people are looking at most is a great way to get insight into current Chatter trends. Actions counted as views include liking, commenting, and viewing a feed item detail. View counts aren’t unique. For example, a user can add three comments to a post, and that is counted as three views. After you set up the report, it’s run weekly.
products:
  - Cross Cloud
release: "264"
---
# Report on Chatter Top 100 Feed Item Views with Interaction Count Report

Get a report on the top 100 feed item views in your organization or community with the primary object Interaction Count Report. Knowing the posts that people are looking at most is a great way to get insight into current Chatter trends. Actions counted as views include liking, commenting, and viewing a feed item detail. View counts aren’t unique. For example, a user can add three comments to a post, and that is counted as three views. After you set up the report, it’s run weekly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30241e80">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e80 ">To create or update custom report types:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e80 ">“Manage Custom Report Types”</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e80 ">To create a public reports folder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e80 ">“Manage Public Reports”</td>

        </tr>
      </tbody>
    </table>

Custom report types are the only way to make reports about the 100 top feed item views. Salesforce doesn’t provide sample top view activity reports or a standard report folder.

![Sample interaction count report in Salesforce Classic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/help_collab_sample_topposts.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Reports on feed activities don’t include information about system-generated posts, such as feed tracked changes.

## Primary Object for Interaction Count Report

When you create a custom report type, select **Interaction Count Reports** for the **Primary Object**.

## Available Interaction Count Report Fields

The following table lists the available fields for Interaction Count reports.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30241e161">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30241e164">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e161 ">Comment Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e164 ">The number of comments on a post</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e161 ">Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e164 ">The number of views on a post</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e161 ">Days for interval</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e164 ">How often the report is run—currently 7, for every seven days (fixed
              value)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e161 ">FeedElement parent</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e164 ">The ID of the group, profile, record, or other entity that is the parent to the feed
              where the content is posted</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e161 ">Feed Item ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e164 ">The ID of the post</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e161 ">Like Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e164 ">The number of likes on the post</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e161 ">NetworkScope</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e164 ">
              <p>The scope of the network where this feed item is available.</p>
              <p style="margin-bottom:0;">This field always has a
                value. For the default network, it’s 00000000000000. If it’s posted in a community, it has
                the ID of the community (also known as the NetworkId). If the value contains an "I," the
                post is parented by a record, like an account, an opportunity, or some other record
                type.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e161 ">Start interval Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30241e164 ">The date that marks the start of the seven-day run interval</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Data is not counted for this report on the same day that a site switches or an org migrates.

#### See Also

- [Characteristics of Chatter Counts](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_counts.htm&type=5&language=en_US)