---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2c30fc0ff03376fc652015429b2992058d67d360a062bd0e5c31de00c27b79a
title: Manager Judgment Deletions in Pipeline Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_judgments_deletions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_judgments_deletions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 729d937c502ee839c63d33e476e072bdd5831464a70f9ee6aca59bcff7ebc4ec
description: Review the scenarios that cause manager judgments to be deleted from opportunities in a pipeline forecast.
products:
  - Sales Cloud
release: "264"
---
# Manager Judgment Deletions in Pipeline Forecasts

Review the scenarios that cause manager judgments to be deleted from opportunities in a pipeline forecast.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

Manager judgments are deleted in role-based forecast types when any of these changes happen.

- An opportunity is deleted.
- The opportunity owner changes to someone who reports to a different forecast manager. If the new opportunity owner reports to the same forecast manager, the forecast manager’s judgment is retained.
- The opportunity owner is no longer enabled to use forecasts in Salesforce.
- The user role of opportunity owner changes, and the owner no longer reports to the forecast manager.
- The forecast manager changes, even if the manager is assigned to the same user role.
- The forecast manager no longer has access to forecasts in Salesforce. All judgments that the forecast manager made are deleted. Any judgments on opportunities that forecast manager owned are also deleted.

For information about how territory-based forecasts are affected, see [Considerations for Managing Territory Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_territory_forecasts_management_considerations.htm&release=264.0.0&type=5 "Before changing your active territory model, review how territory forecast data and performance can be affected.").