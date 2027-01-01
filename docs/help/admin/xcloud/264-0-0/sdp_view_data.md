---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6eed7175f46efe31d776f2c14cc715255edc1d85c11c101ab053b087731fb2e4
title: View Data Sources and Targets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_view_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_view_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fb2519f364c29f0f02768bd8794107ca05138527e1d2e4c7c672170811491fd
description: Use Data Manager’s Data tab to access data available for recipes. You can view datasets created by recipes that can be used as sources in other recipes. You can also view all connected objects.
products:
  - Cross Cloud
release: "264"
---
# View Data Sources and Targets

Use Data Manager’s Data tab to access data available for recipes. You can view datasets created by recipes that can be used as sources in other recipes. You can also view all connected objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

To edit a dataset, click the dropdown (![Drop Down button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_drop_down.png)) for the dataset on the Dataset subtab, and select **Edit**. You can change the app and metadata file of a dataset. You can also set up actions on dataset fields, restore a previous version of a dataset, and delete the dataset.

![The Datasets subtab on the Data tab shows datasets, which can be sources or targets of recipes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_data_manager_data_tab_datasets_subtab.png)

On the Connected subtab, you can view all connected objects, their connection name, and the last time they ran. To edit or delete an existing connection, click the dropdown (![Drop Down button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_drop_down.png)), and select **Edit** or **Delete**.

![The Connected subtab on the Data tab shows all connected objects created from syncs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_data_manager_data_tab_connected_subtab.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note Ignore the Live subtab. Live connections aren’t supported by Data Pipelines.