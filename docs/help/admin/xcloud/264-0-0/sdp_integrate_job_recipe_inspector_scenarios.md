---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78c10d9cfd927a7b6dd64240a607bd7870ed26af7f3902d82c89d890ac4c9654
title: Recipe Inspector Scenarios
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_integrate_job_recipe_inspector_scenarios.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_job_recipe_inspector_scenarios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4efbbed2cf528dd7d152324d251419e355a439e3c2549d9eb2eee461ddf9182f
description: The Salesforce Data Pipelines recipe inspector details provide information about the complexity of runtime processing. The following are common scenarios seen in the recipe inspector and what they mean.
products:
  - Cross Cloud
release: "264"
---
# Recipe Inspector Scenarios

The Salesforce Data Pipelines recipe inspector details provide information about the complexity of runtime processing. The following are common scenarios seen in the recipe inspector and what they mean.

## `0` Rows Out

0 Rows Out during recipe execution occurs for various reasons. One common reason is because the recipe performs the data load from a previous stage or source and operations “in place.” Therefore, the stage records no output rows. These “in place” transformations are necessary to perform the next steps.

![Shows a "zero rows out" scenario in the recipe inspector details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/salesforce_data_pipelines/images/sdp_integrate_recipe_inspector_zero_rows_out.png)

## Multiple Recipe Nodes in One Stage

The stage name value may show one node name or a comma-delimited list of node names. When a list of node names is present, it represents the recipe nodes that ran together for optimization purposes.

![Shows a "multiple nodes in one stage" scenario in the recipe inspector details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/salesforce_data_pipelines/images/sdp_integrate_recipe_inspector_multi_nodes.png)

## Internal Stages

Internal stages represent data prep work done before actual executions, such as joins or aggregations. They run separately and can have time costs associated with them.

![Shows an "internal stages" scenario in the recipe inspector details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/salesforce_data_pipelines/images/sdp_integrate_recipe_inspector_internal_stages.png)

## Cached Reads

If the input dataset is a staged dataset, recipe execution treats the read of one entire dataset as one row. Caching staged datasets optimizes performance. The node reports one row in because reporting the correct row count requires additional performance overhead. The counts for the rows out are usually accurate.

![Shows a "cached reads" scenario in the recipe inspector details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/salesforce_data_pipelines/images/sdp_integrate_recipe_inspector_cached_reads.png)