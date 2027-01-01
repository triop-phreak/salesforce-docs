---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3a676b5653ddbd6958d744f094289f97e5dcd368afc83e9e3c79e21a8cef5aa
title: Manage Pipelines with Pipeline Inspection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_inspection_managing_pipelines_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_managing_pipelines_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96cbcbfb87775ad5f2e7575d742508c1da7d76b052e092655fa4637bcd2d8141
description: Spot deals that need attention and summarize metrics the way you track sales with a single, consolidated view of your pipeline. You can apply filters, save views, and zero in on highlighted changes to key opportunity fields.
products:
  - Sales Cloud
release: "264"
---
# Manage Pipelines with Pipeline Inspection

Spot deals that need attention and summarize metrics the way you track sales with a single, consolidated view of your pipeline. You can apply filters, save views, and zero in on highlighted changes to key opportunity fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Pipeline Inspection.">View supported editions</a>.</td></tr></tbody></table>

 [![Watch Video Demo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/resources-global/_corporate/images/play_btn.png) Ensuring Sales Rep Accountability with Pipeline Inspection (English Only)](https://salesforce.vidyard.com/watch/SAUiFWxho1uhuqvg3yi7MP)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_important.png)

Important Starting in Summer ’25, data from Activity Metrics and Activity 360 Reporting isn’t available in Pipeline Inspection unless previously set up. This change affects the counts of activities by type in Activity Timeline and the Who’s Involved feature. If you’re already using Activity Metrics and Activity 360 Reporting data in Pipeline Inspection, you can continue to do so until these Einstein Activity Capture reporting tools are retired. See [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1&language=en_US).

Access Pipeline Inspection from the Opportunities list view.

![The Pipeline Inspection button on the Opportunities list view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/pipeline_inspection/pipeline_inspection_2_button.png)

## Configure Your Pipeline Inspection View

Your Salesforce admin sets which list view you see the first time that you open Pipeline Inspection. You see either My Pipeline or the public list view that’s first alphabetically. Switch to another view at any time, and filter your view multiple ways.

![Filters and the filter side panel on the My Pipeline view in Pipeline Inspection](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/pipeline_inspection/pipeline_inspection_2_views_filters.png)

Use the quick filters (1) to narrow the view by time period, sales rep, team, or territory. Quick filters change your view for the current session. To get an even narrower view of your pipeline, use the filter panel (2) to add more criteria, such as accounts, amounts, and stages. Unlike the quick filters, these filters apply to your list views until you remove them. For example, each time that you return to My Pipeline, the view is based on the filters that you saved in the filter panel.

The pipeline metrics (3) also act as filters. When you select a metric, a list of matching opportunities is shown. To create, clone, rename, and delete custom pipeline views, click the gear icon (4).

## Select Pipeline Metrics

View and filter your pipeline from different perspectives by using metric groups, such as Forecast Category or Pipeline Changes. You can also summarize metrics by Amount, Quantity, Expected Revenue, or a custom currency or number field. For more information, see [Pipeline Inspection Metrics and Fields](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_metrics_and_fields.htm&release=264.0.0&type=5 "The metrics shown in Pipeline Inspection are key performance indicators tracked in sales pipelines. The fields in the Pipeline Inspection opportunity list give more detailed information about the opportunities in the pipeline.") and [Set or Change the Summary Field for Pipeline Inspection Metrics](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_set_change_summary_field.htm&release=264.0.0&type=5 "Select from several field types to summarize metrics in Pipeline Inspection, based on fields that your Salesforce admin configured. For example, use a currency field to see totals for annual recurring revenue, or a number field to view product quantities. Available fields include Amount, Quantity, Expected Revenue, and custom currency and number fields.").

## Customize Your Pipeline Inspection View

The default Pipeline Inspection views show preselected fields as columns. Choose the fields that you want to include from the gear icon (1). Some fields are available only if your admin has set up the prerequisite features. See [Pipeline Inspection Metrics and Fields](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_metrics_and_fields.htm&release=264.0.0&type=5 "The metrics shown in Pipeline Inspection are key performance indicators tracked in sales pipelines. The fields in the Pipeline Inspection opportunity list give more detailed information about the opportunities in the pipeline.").

Open the Pipeline Inspection side panel (2) to dig into the details. For example, the Insights tab of the side panel lists AI insights from call recordings, emails, service cases, and other sources. It also shows a snapshot of opportunity metrics. The Activity tab (3) shows recent and upcoming activities and aggregate activity counts.

![The Pipeline Inspection view showing the side panel opened to the Activity tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/pipeline_inspection/pipeline_inspection_2_side_panel.png)

## Mark Opportunities as Important

To track your priority deals, click the bookmark icon (1) next to the opportunity name to mark it as important. Go to the My Important Opportunities view dropdown to see all opportunities that you marked as important. The important opportunities filter (2) narrows any other saved view to just its important opportunities.

![The Pipeline Inspection view showing an opportunity that's marked as important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/pipeline_inspection/pipeline_inspection_2_important_opps.png)

## Edit Opportunities Inline

To keep your opportunities accurate, edit fields inline as you review your pipeline. You can edit the Amount field on opportunities without products in pipeline views. You can edit opportunities of multiple record types inline in the same list view. Hover over an editable field and click the pencil icon.

## Review Recent Opportunity Changes

The opportunity list highlights changes from the previous 7 days. Changes to amounts, close dates, forecast categories, and stages appear in red and green text and arrows. Opportunities with no updates to the Next Steps field in 7 days or more are flagged with a red clock icon. Hover over a changed field to see more insights, such as what changed, when, and who made the change.

![Next Step hover component showing Next Step field not updated](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/pipeline_inspection/pipeline_inspection_2_opp_changes.png)

#### See Also

- [Guidelines and Limits for Pipeline Inspection](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_guidelines.htm&release=264.0.0&type=5 "Keep in mind some important guidelines and limits of the Pipeline Inspection features so that you can manage your pipeline more effectively and close more deals.")
- [Einstein Features in Pipeline Inspection](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_einstein_features.htm&release=264.0.0&type=5 "Let AI help your sales team focus on the right opportunities so they can close more deals.")
- [Pipeline Inspection Metrics and Fields](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_metrics_and_fields.htm&release=264.0.0&type=5 "The metrics shown in Pipeline Inspection are key performance indicators tracked in sales pipelines. The fields in the Pipeline Inspection opportunity list give more detailed information about the opportunities in the pipeline.")