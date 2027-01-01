---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3f1074ad91949c740d410654e506e95054804eff4a2fcd1a0134fa30f7e72e5
title: Define Forecast Managers and Their Subordinates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_setting_up_your_forecasts_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_setting_up_your_forecasts_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51ba2c6d2d3bac4db04dec07950b46b16baa5323872d2859b1156d5479537ad8
description: The forecasts hierarchy is a nested, expandable list of forecast managers and subordinates that determines how forecasts roll up within your company and who can view and adjust them. The forecast hierarchy is based on the user role hierarchy, or the territory hierarchy if territory forecasts are enabled. To ensure that everyone has access to the forecasts they need, keep your forecast hierarchy up to date.
products:
  - Sales Cloud
release: "264"
---
# Define Forecast Managers and Their Subordinates

The forecasts hierarchy is a nested, expandable list of forecast managers and subordinates that determines how forecasts roll up within your company and who can view and adjust them. The forecast hierarchy is based on the user role hierarchy, or the territory hierarchy if territory forecasts are enabled. To ensure that everyone has access to the forecasts they need, keep your forecast hierarchy up to date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong> (role-based forecast hierarchy only), <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

If you plan to use role-based forecasts, do the following to ensure everyone can see their forecasts.

- Set up your user role hierarchy.
- Assign a forecast manager to the top level of the forecast hierarchy.
- Verify that each sales manager with subordinates is designated as a forecast manager.

If you plan to use territory forecasts, assign a forecast manager to every territory for which you want to show rolled-up forecasts.

1. From Setup, in the Quick Find box, enter Forecasts Hierarchy, and then select **Forecasts Hierarchy**.
2. To see the available roles, click **Expand All**.
3. Click **Enable Users**, and then move users between the Available Users and Enabled Users lists. If you enabled a user page to allow forecasting, the user’s name appears in the Enabled Users list.
4. To select a forecast manager for each manager role in the role-based hierarchy, click **Assign Manager** or **Edit Manager** next to the role, and then select a name from the Forecast Manager dropdown list.
5. Save your changes.
6. If you’ve enabled territory forecasts, [assign forecast managers to territories](https://help.salesforce.com/s/articleView?id=sales.tm2_assign_forecast_managers_to_territories.htm&type=5&language=en_US).

As roles or users change in your company, be sure to update the forecast hierarchy to reflect the correct forecast managers. If a user assigned as a forecast manager is deactivated or removed from Salesforce, or is removed from a role or territory, forecast numbers don't roll up correctly.

#### See Also

- [Allow Forecast Adjustments](https://help.salesforce.com/s/articleView?id=sales.forecasts3_enable_adjustments_intro.htm&release=264.0.0&type=5 "Help your sales team produce the most accurate forecast possible and allow managers or forecast users to adjust rollup values.")
- [Give Users Access to Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_users_access_parent.htm&release=264.0.0&type=5 "Give all users who review and interact with forecasts user permission to access the forecast features and access to the Forecasts tab.")