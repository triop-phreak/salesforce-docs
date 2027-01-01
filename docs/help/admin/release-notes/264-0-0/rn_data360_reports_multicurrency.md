---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dcf13d6fa1958c50216180dc55bd136323dad298eab1af9795ef20baf30356e
title: Report on Multiple Currencies in Data 360 Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_data360_reports_multicurrency.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data360_reports_multicurrency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74ee85fae340f41b912afaa0d72218aee7eaadb80ec62fcc7d4122105477de3f
description: Analyze global revenue more accurately with currency support in Data 360 reports. Users can view original and converted currency values in a selected report currency to compare data across regions and business units. In multi-currency orgs, Data 360 reports use converted values for totals, sorting, filtering, and grouping, helping teams analyze currency data consistently. After multiple currencies are enabled, you can’t turn off the setting.
products:
  - Cross Cloud
release: "264"
---
# Report on Multiple Currencies in Data 360 Reports

Analyze global revenue more accurately with currency support in Data 360 reports. Users can view original and converted currency values in a selected report currency to compare data across regions and business units. In multi-currency orgs, Data 360 reports use converted values for totals, sorting, filtering, and grouping, helping teams analyze currency data consistently. After multiple currencies are enabled, you can’t turn off the setting.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions.

**How:** To use currency conversion in Data 360 reports, activate multiple currencies in your org and confirm that currency fields are mapped correctly.

In the report editor, locate the converted currency field in the Fields panel (1) and drag it into the Columns section (2). Select the report currency at the bottom of the report editor (3) to view the converted currency column in a specific currency, and then save the report (4).

![Multicurrency reporting in Data 360 reports](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_dcr_multicurrency_reports.png)

#### See Also

- [_Salesforce Help_: Currency Support in Data 360 Reports](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_multicurrency_support.htm&language=en_US)
- [_Salesforce Help_: Manage Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_currency.htm&language=en_US)
- [_Salesforce Help_: Set Your Personal or Organization-Wide Currency](https://help.salesforce.com/s/articleView?id=xcloud.admin_currency_set.htm&language=en_US)