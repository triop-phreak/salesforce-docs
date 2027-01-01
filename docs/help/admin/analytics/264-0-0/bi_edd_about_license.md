---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf27554b255d32f486f532b3ec47f004f44966208a07a563d4069682d66ce229
title: License and Permissions Requirements for Einstein Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_about_license.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_about_license.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba60283fe8ea369904c6b4f954747cd8f5eeccb3f10ff76f45933ee91922a6b2
description: To use Einstein Discovery, your org must be provisioned with an applicable license, and user accounts must be assigned the appropriate permissions.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# License and Permissions Requirements for Einstein Discovery

To use Einstein Discovery, your org must be provisioned with an applicable license, and user accounts must be assigned the appropriate permissions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## CRM Analytics Plus License and Einstein Predictions License

CRM Analytics Plus license and Einstein Predictions are single-user licenses that provide access to Einstein Discovery. These licenses are available for an extra cost. Both licenses provide two identical permission sets.

- CRM Analytics Plus Admin provides admin-level access to all Einstein Discovery features.
- CRM Analytics Plus User provides restricted access to models. For example, the View Einstein Discovery Recommendations system permission allows users to view predictions and improvements derived from models.

These permission sets are automatically created when the CRM Analytics Plus or Einstein Predictions license is provisioned in your org. For instructions on giving users access to Einstein Discovery, see [Assign Einstein Discovery Permission Sets to Users](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_setup_assign_permsets.htm&release=264.0.0&type=5 "After you have defined permission sets for Einstein Discovery users, you can assign the appropriate permission sets to individual users or groups of users. You can assign multiple permission sets to an individual user account."). To learn more about specific license requirements and limits, see [Einstein Discovery Capacities and Requirements](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&release=264.0.0&type=5 "Einstein Discovery has limits for CRM Analytics datasets, models, and predictions.").

## Einstein Discovery in Tableau License

Tableau users with the Einstein Discovery in Tableau license get access to predictions and improvements only. This license is available for an extra cost. To learn more, see [Prerequisites for Einstein Discovery in Tableau](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_tableau_intro_prereqs.htm&release=264.0.0&type=5 "Einstein Discovery in Tableau is supported in Tableau version 21.1 or later. Integration requires the appropriate license and user account setup.").

#### See Also

- [Assign Einstein Discovery Permission Sets to Users](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_setup_assign_permsets.htm&release=264.0.0&type=5 "After you have defined permission sets for Einstein Discovery users, you can assign the appropriate permission sets to individual users or groups of users. You can assign multiple permission sets to an individual user account.")
- [Introduction to Einstein Discovery](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_about.htm&release=264.0.0&type=5 "Einstein Discovery augments your business intelligence with statistical modeling and machine learning to identify, surface, and visualize insights into your business data. Einstein Discovery is integrated into your Salesforce environment so that you can quickly operationalize data analysis, predictions, and improvements with clicks, not code. In addition, developers can use the Einstein Prediction Service to programmatically retrieve predictions and write predictions to custom fields. Data specialists can predict outcomes within recipes and dataflows. Tableau users can get Einstein Discovery predictions and improvements for their Tableau data.")