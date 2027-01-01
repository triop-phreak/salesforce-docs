---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03ea6dd82aee546eeff61202ce5354b507f80310d46d0f94af98f7777aa41e91
title: Adjustment Deletions in Pipeline Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_adjustments_purges.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_adjustments_purges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1339b624e305cd339273b3f4329fa3f70b5f0dd39ff1a0a2688b2febbca49020
description: Review the scenarios that cause manager judgments and forecast adjustments to be deleted.
products:
  - Sales Cloud
release: "264"
---
# Adjustment Deletions in Pipeline Forecasts

Review the scenarios that cause manager judgments and forecast adjustments to be deleted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience in <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

Changing some forecasting and custom fiscal year settings can delete forecast adjustments, but underlying data isn’t affected. Adjustments are deleted when your admin does any of the following.

- Disables forecasts.
- Disables manager adjustments. Only adjustments made by forecast managers to their subordinates’ and child territory forecasts are deleted.
- Disables owner adjustments. Only adjustments made by forecast users to their own forecasts, including territory forecasts they own, are deleted.
- Changes your forecast period setting from quarterly to monthly or from monthly to quarterly.
- Disables a forecast type. Only adjustments for that forecast type are deleted.
- Changes the start month of your fiscal year when the forecast period is set to quarterly. Quotas and adjustments are deleted.
- Deletes a product family. Quotas and adjustments are deleted for the product family.
- Switches from cumulative forecast rollups to individual forecast category rollups or from individual to cumulative rollups.
- Creates a custom fiscal year for the first time. All adjustments and quotas for the corresponding and following standard fiscal years are deleted.
- Deletes a custom fiscal period or quarter. Forecast adjustments and quotas for that period or quarter are also deleted.

For role-based forecast types, adjustments are also deleted when:

- You’re no longer a forecast manager. Only adjustments that you made to subordinates’ forecasts are deleted.
- You’re removed from a role that’s set as a forecast manager in the forecast hierarchy. Only adjustments that you made to subordinates’ forecasts are deleted.
- You’re deactivated as a user.

#### See Also

- [Adjustments in Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_adjustments_overview.htm&release=264.0.0&type=5 "A forecast adjustment indicates an assessment about the sales value that a forecast manager or sales rep feels confident of closing during of the forecast period. Adjusting Best Case and Commit forecasts values is a way to accurately gauge where a sales team is on their path to hitting its sales numbers. An adjustment doesn’t change the underlying gross rollup and doesn’t appear in reports. It just adds a layer of detail to a forecast.")
- [Considerations for Managing Territory Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_territory_forecasts_management_considerations.htm&release=264.0.0&type=5 "Before changing your active territory model, review how territory forecast data and performance can be affected.")
- [Make Adjustments to Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_adjusting_forecasts.htm&release=264.0.0&type=5 "Adjusting overstated or understated Best Case, Most Likely, or Commit forecast values gives you a more accurate picture of the path to hitting your forecast or quotas. Updating the rollup values on the forecasts page doesn’t change the underlying amounts or quantities in the opportunities that make up the forecast.")