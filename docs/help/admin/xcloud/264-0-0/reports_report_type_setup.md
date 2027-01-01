---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22e5ec1afcd56029a112774733b407589c9737df0329953e7244e2fd212175b9
title: Custom Report Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/reports_report_type_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.reports_report_type_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a48e5b972d05255040889b1bd0f6da5df83107aac10da275b1c6306698f0b0ca
description: A report type defines the set of records and fields available to a report based on the relationships between a primary object and its related objects. Salesforce provides standard report types for objects. You can also create custom report types to include additional objects and fields that your users need to see in a report.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Custom Report Types

A report type defines the set of records and fields available to a report based on the relationships between a primary object and its related objects. Salesforce provides standard report types for objects. You can also create custom report types to include additional objects and fields that your users need to see in a report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)

Tip Setup with Agentforce can help you manage custom report types more efficiently. For more information, see [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US) and [Reports and Dashboards in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_reports.htm&language=en_US).

- **[Considerations and Guidelines for Custom Report Types](https://help.salesforce.com/s/articleView?id=xcloud.reports_custom_report_type_considerations.htm&release=264.0.0&type=5)**  
    When creating a custom report type, keep these considerations and guidelines in mind.
- **[Create a Custom Report Type in the Legacy Custom Report Type Builder](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&release=264.0.0&type=5)**  
    Build a custom report type on any object, even objects that you don’t have permission to view. A custom report type provides more flexibility with object relationships and can include fields from objects with lookup relationships to expand the data available for report users.
- **[Create a Custom Report Type in the Enhanced Custom Report Type Builder](https://help.salesforce.com/s/articleView?id=xcloud.reports_enhanced_defining_report_types.htm&release=264.0.0&type=5)**  
    A custom report type provides more flexibility with object relationships. It can include fields from objects with lookup relationships to expand the data available for report users. You can build a custom report type in the Enhanced Custom Report Type Builder on any object, even objects that you don’t have permission to view.
- **[Edit or Delete a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_manage_report_type.htm&release=264.0.0&type=5)**  
    You can update or delete a custom report type. When you delete a custom report type, you can’t restore it.
- **[Limits on Report Types](https://help.salesforce.com/s/articleView?id=xcloud.reports_report_type_guidelines.htm&release=264.0.0&type=5)**  
    Custom report types are subject to some limits for high performance and usability.