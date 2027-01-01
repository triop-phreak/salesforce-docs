---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91e61eeca7bb9b220bf0fe91ce5c6afa7bf486ea14584896ec081117121e2aa9
title: Preview Results in a Batch Data Transform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_preview_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_preview_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3e2f3f225289e5ed1c1a8e767fa939faddf757dd6303a3cf50c94d1a62b753a
description: Catch mistakes early by reviewing the results of each node and transformation that you add to a batch data transform. Each user can initiate up to 4,000 previews per hour. The preview shows a sample of the latest available data, up to 5,000 rows.
products:
  - Data 360
release: "264"
---
# Preview Results in a Batch Data Transform

Catch mistakes early by reviewing the results of each node and transformation that you add to a batch data transform. Each user can initiate up to 4,000 previews per hour. The preview shows a sample of the latest available data, up to 5,000 rows.

When you preview a DLO transform, the data preview applies the data space filter for the selected data space. However, when the transform is actually run, this filter is not applied, and all data within the DLO is processed.

DMOs always have an associated data space and the data space filter is consistently applied both when viewing the data preview and when running the transform.

1. In the batch data transform, select a node in the canvas to view its results.
    
    If you add a Filter node, the preview filters the currently sampled rows. For example, the batch data transform processes 20,000 rows. The preview shows 5,000 sample rows for the Aggregate node. If you add a Filter node after the Aggregate node, you might see only 4,000 of the same sampled rows. The preview doesn’t retrieve an updated sample of 5,000 rows for the Filter node.
2. If needed, edit the node to ensure that it produces the correct results.
3. In a Transform node, select a transformation step.
    
    If needed, edit the transformation to ensure that it produces the correct results. If the data preview for a node doesn’t complete immediately, view its build status at a glance with the progress wheel. Mouse over the wheel to see the percent built.
4. To focus on columns that are impacted by a node or transformation, hide a column from the preview.
    
    Hiding a column from preview doesn’t remove it from the data transform, but it can increase performance when previewing results. By default, the first 100 columns of each source object in an input node are shown in preview. To hide a column that doesn’t require preview, select it and click the Hide button in the Transform toolbar.
    
    1. In the Preview tab, select a column in the Preview tab.
    2. Click the Hide button ![Hide button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/hideIcon.png).
    3. To increase preview performance, click **Hide Unused** in the Transform toolbar.
5. If data preview is delayed, disable data preview. You can always turn it back on when you want to see your progress.
6. To view only the columns and hide the data, click the **Columns** tab.
7. Save the data transform.