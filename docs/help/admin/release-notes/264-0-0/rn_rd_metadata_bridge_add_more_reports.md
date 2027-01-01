---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58a73596705eccaa9cd814888d13370d070954f2303315f282950fbcf3765823
title: Include More Report Data in Your Semantic Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_rd_metadata_bridge_add_more_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_rd_metadata_bridge_add_more_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7edef610b1363dc538ea7640413d1500b764e5fe8bbad0c3fc9036b45939d35c
description: Make sure that your semantic model reflects all your critical business data by adding reports beyond the ones that the Reports Metadata Bridge suggests. Search for and select the reports that you want, and the bridge traces each one through its report type and adds the underlying objects to your semantic model. Previously, you could include only the reports that the bridge suggested.
products:
  - Cross Cloud
release: "264"
---
# Include More Report Data in Your Semantic Model

Make sure that your semantic model reflects all your critical business data by adding reports beyond the ones that the Reports Metadata Bridge suggests. Search for and select the reports that you want, and the bridge traces each one through its report type and adds the underlying objects to your semantic model. Previously, you could include only the reports that the bridge suggested.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions.

**How:** When you create or extend a semantic model, in the Review and Select Source Report Types step, click **Add More Reports**.

![Selecting Add More Reports button in step 1 of Reports Metadata Bridge](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_rd_rmb_add_more_reports.png)

In the Select Reports to Include window, search for and select the reports that you want, and then click **Save**.

![Selecting the additional reports to include in the Reports Metadata Bridge](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_rd_rmb_select_reports_to_include_window.png)

The reports you add appear in the Selected Reports list.

![Selected Reports section showing the reports selected using the Add More Reports option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_rd_rmb_selected_reports_list.png)

#### See Also

- [_Salesforce Help_: Review and Select Source Reports](https://help.salesforce.com/s/articleView?id=analytics.rd_analytics_metadata_bridge_generate_from_report.htm&language=en_US)