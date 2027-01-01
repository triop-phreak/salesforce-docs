---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bf4c62aebe36df39336c815fcd97a850c7b061b10b1eeecae45d849cd0a5e95
title: View and Manage Background Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_background_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_background_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b7d122cb7ef8c86f5f0ac4908ef6dd55f1b4bf6a5ce58eaaae0c826f49d47b3
description: After you've set up a report to run in the background, you can view and manage it from the background report exports list.
products:
  - Cross Cloud
release: "264"
---
# View and Manage Background Reports

After you've set up a report to run in the background, you can view and manage it from the background report exports list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Running reports in the background is only supported in the Report Wizard. The Report Builder doesn’t support running reports in the background.

1. From Setup, enter Background Report Exports in the Quick Find box, then select **Background Report Exports**.
    
    The background report exports list appears.
2. View the details of a report exported to the background, such as its name, status, and location, by clicking the name of a report in the Job Name column.
3. To cancel a pending export or to delete a report from the background report exports list, click **Cancel** or **Del** next to the name of a report .
    
    When a report exported to the background finishes running, it’s available for viewing in the background report exports list for 48 hours. After 48 hours, the report is automatically deleted.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_important.png)
    
    Important Reports deleted from the background report exports list are permanently deleted and _not_ sent to the Recycle Bin.
4. To view any reports that have been exported to the background since you began viewing the background report exports list, click **Refresh List** .