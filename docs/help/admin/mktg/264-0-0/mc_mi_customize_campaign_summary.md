---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 646473d166a71020bab239991351d4374664625b770b9b3babf1f4faec76b48b
title: Customize the Campaign Summary in Marketing Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_customize_campaign_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_customize_campaign_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcf07563799712ad99531e2aae9e9e6cbe9b4ec63bc032073452f957d4f853a8
description: The campaign summary helps you quickly understand how your campaigns are performing. In the Home tab, you see an overall summary of all campaign objectives. In the Marketing Analytics dashboards, you see summaries grouped by objective and tailored to each dashboard. Select objectives, define the metrics that measure success, and take action directly from the summary.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Customize the Campaign Summary in Marketing Intelligence

The campaign summary helps you quickly understand how your campaigns are performing. In the Home tab, you see an overall summary of all campaign objectives. In the Marketing Analytics dashboards, you see summaries grouped by objective and tailored to each dashboard. Select objectives, define the metrics that measure success, and take action directly from the summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong> and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14835e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14835e68 ">To customize a campaign summary:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14835e68 ">Marketing Intelligence Admin </td>

          </tr>
        </tbody>
      </table>

You can customize the campaign summary in both the Home tab and the Marketing Analytics dashboards.

In the Home tab, select up to 6 metrics to include in the campaign summary. Default thresholds reflect the lowest and highest values across all channels, and you can adjust them to align with your campaign goals.

In the Marketing Analytics dashboards, summaries are grouped by objective. Select up to 4 objectives, and for each objective choose up to 4 metrics and adjust thresholds to define performance. In Performance Overview and Segment Intelligence, thresholds use the lowest and highest values across connected channels. In Channel Summaries, thresholds follow industry benchmarks

Changes you make in one dashboard don’t affect others.

You can also reuse the summary in any custom dashboard as a collection, for a consistent view of campaign health alongside your own metrics.

1. Open the summary that you want to customize.
2. Open the campaign summary menu, and then click **Customize**.
3. To customize from the Home tab
    1. Search or select up to 6 metrics to include in the campaign summary.
    2. Hover over a metric to adjust its thresholds. Default thresholds reflect the lowest and highest values across all channels.
4. To customize from Marketing Analytics dashboards:
    1. Search or select up to 4 objectives to include in the dashboard campaign summary.
    2. To change the related metrics for an objective, click the objective and select the metrics you want (up to 4 per objective).
    3. Hover over a metric to adjust its thresholds.
5. Click **Save** to apply your changes.
6. (Optional) Click **Optimize** on an objective to open the Paid Media Agent and take action.

Customizations apply only to the dashboard you edited. Other dashboards and the Home tab aren’t affected. To reset all defaults, open the campaign summary menu and click **Restore Defaults**.