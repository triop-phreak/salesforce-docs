---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62999a154fe60935cc9f0fab93c59eccd8ed9ed707164c0e88e8d4a555d4fc22
title: Equivalent Fields in Dashboard Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboard_filters_equivalent_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboard_filters_equivalent_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8939ab0e39dbe4f74ac57f496c8bf2d84c95549521511287310aad485578c113
description: Fields that you select for a dashboard filter often have equivalent fields, which are derived from the same field on the underlying Salesforce object.
products:
  - Cross Cloud
release: "264"
---
# Equivalent Fields in Dashboard Filters

Fields that you select for a dashboard filter often have equivalent fields, which are derived from the same field on the underlying Salesforce object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

For example, equivalent fields for the Account Name field in the Account object include

- Contact Account Name and Parent Account in the Cases object
- Parent Account and Primary Partner in the Opportunities object

Equivalent fields add flexibility to your filtering options. You can filter on fields that are similar but not the same, and you can apply different equivalent field filters to individual widgets. In Salesforce Classic, widgets are called components.

When defining a filter, if the field you select has equivalent fields, hover over (![the info icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icon_info.png)) to see them.

![Add Filter window showing the list of equivalent fields for the Account Name field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/dashboard_equiv_fields_hover.png)

The default equivalent field that’s selected for the filter match is determined automatically for each component. But you can change the default field for individual widgets as needed. For example, this dashboard has one widget based on the Accounts object, one based on the Cases object, and one based on the Opportunities object. An Account Name filter was added.

![Dashboard in edit mode with 3 widgets and an Account Name filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/dashboard_equiv_fields_dashboard.png)

To see which equivalent field is selected for the match in the widget, click ![the filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icon_filter.png).

For the widget based on the Accounts object, the default field for the Account Name filter is Account Name. If you change it to Parent Account, then when a user applies the Account Name filter on the dashboard, this widget is filtered by Parent Account.

![Equivalent field options for the Accounts based widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/dashboard_equiv_fields_accounts.png)

For the widget based on the Cases object, Account Name is the default field, but you can change it to Parent Account or Contact Account Name.

![Equivalent field options for the Cases based widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/dashboard_equiv_fields_cases.png)

For the widget based on Opportunities, Primary Partner is the default field, but you can change it to Account Name or Parent Account.

![Equivalent field options for the Opportunities based widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/dashboard_equiv_fields_opportunities.png)

#### See Also

- [Add a Dashboard Filter](https://help.salesforce.com/s/articleView?id=analytics.dashboard_filters_editing.htm&release=264.0.0&type=5 "To create a dashboard filter, select a field that contains the information that you want to filter, then specify the values that you want your filter to match.")