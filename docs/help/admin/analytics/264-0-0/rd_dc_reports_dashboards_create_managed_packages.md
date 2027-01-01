---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e84ab62a4b30b36b474572b2f6dc70b1406ff279f9ba0f6921112d31e7f86824
title: Distribute Reports and Dashboards on Semantic Data Models with First-Generation Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_reports_dashboards_create_managed_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_create_managed_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 118074cdf8f22ff48851d5b1b7b82056ffc4a7ba0f71de72da15efc5debe35d1
description: You can deploy semantic model reports and dashboards from a source org to a target org when the semantic model is located in the same dataspace in both orgs.
products:
  - Cross Cloud
release: "264"
---
# Distribute Reports and Dashboards on Semantic Data Models with First-Generation Managed Packages

You can deploy semantic model reports and dashboards from a source org to a target org when the semantic model is located in the same dataspace in both orgs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Data 360</span> in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup in your Developer Edition org, select **Package Manager** and click **New** to [create a managed package](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/uploading-packages.html).
2. Click **Add** in the Components tab, then from the Component Type dropdown list, select and add Reports and Dashboards to the package.
3. To ensure all dependent assets and appropriate [permission sets and profile settings](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/distribution-perm-sets-profile-settings.html) are added, click **View Dependencies**.
4. After your reports and dashboards are packaged, [prepare them for distribution](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/uploading-packages.html).

To install the reports and dashboards in the target org, copy the URL of the managed package and log into the target org. Follow the on-screen instructions to install the managed package.