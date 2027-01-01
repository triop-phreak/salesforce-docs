---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd3d3c29a08500449d69102c33d89e43b712abece9d3efd594c1ce6982f7f39e
title: Deploy Reports and Dashboards on Semantic Data Models Using Change Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_reports_dashboards_distribute_with_change_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_distribute_with_change_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9c90348a5f60638a50c1d8254c4ff9621ea92d368fd495bc7f0aeb61111e4ee
description: You can deploy semantic model reports and dashboards from a sandox to a production org using an outbound change set.
products:
  - Cross Cloud
release: "264"
---
# Deploy Reports and Dashboards on Semantic Data Models Using Change Sets

You can deploy semantic model reports and dashboards from a sandox to a production org using an outbound change set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Data 360</span> in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Before deploying the change set, [verify the deployment connection between the sandbox and production org](https://help.salesforce.com/s/articleView?id=platform.changesets_about_connection.htm&language=en_US). Also, [confirm that the production org is authorized to receive change sets](https://help.salesforce.com/s/articleView?id=platform.t_changesets_deployment_connection.htm&language=en_US).

Before packaging reports or dashboards, ensure the underlying semantic data model exists in both the sandbox and production orgs with the same apiName.

1. From Setup in your sandbox, enter Outbound Change Sets in the Quick Find box, then select **Outbound Change Sets**.
2. In the Change Sets list, click the name of a change set, or create a new one.
3. In the Change Set Components section, click **Add**.
4. From the Component Type dropdown list, select and add Reports and Dashboards to the change set.
5. To add dependent components, click **View/Add Dependencies** and choose the components you want to add.
6. Click **Add to Change Set**.
7. In the change set’s detail page, click **Upload**.
8. In the production org, from Setup, enter Inbound Change Sets in the Quick Find box, then select **Inbound Change Sets**.
9. Click **Deploy** next to the change set containing the semantic model report and dashboard components.