---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9721d5c7d83910ce8954a0d9173620156b69550ae9627c24ac715f29f743169
title: Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57f8b59270b530f5e39ea8dee1f394b32f3086fac7b5df2ed740f8aabc172d2e
description: You run a report asynchronously from the Tracking tab in Email Studio and have them delivered to your email inbox or FTP server. Use the Report Status and History screen to view a list of reports that have been requested in your account. This list shows the status, scheduled run time, delivery channel, and delivery details for scheduled reports in the workspace.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Reports

You run a report asynchronously from the Tracking tab in Email Studio and have them delivered to your email inbox or FTP server. Use the Report Status and History screen to view a list of reports that have been requested in your account. This list shows the status, scheduled run time, delivery channel, and delivery details for scheduled reports in the workspace.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note As of May 25, 2018, email reports that reference individual subscribers no longer includes subscribers who were deleted using the legacy Email Studio delete functionality.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note The available reports in Email Studio are no longer updated. The standard reports available within Email Studio are also available within Analytics Builder, including Mobile and Content Builder reports. Continue to run your Custom Reports within Email Studio.

If you use Automation Studio, you can run a report in an automation.

When you run a report, you specify the parameters, file format, delivery method, and when to run the report. Report parameters can vary by report. When the report parameters include a start date and an end date, you can choose to select a relative date range instead of a static date range when you run the report.

For sends with reporting suppressed, the email is sent to the designated list without the job appearing in the reports. The job is automatically added to the Test Send Emails folder in tracking.

 
| Date Range | Description or Example |
| --- | --- |
| The last full week | The last Sunday-to-Saturday period that completed before the report running. For example, if you run the report on Tuesday, August 12, the report will include information from Sunday, August 3, through Saturday, August 9. |
| The last full month | The last calendar month that completed before the report running. For example, if you run the report on Tuesday, August 12, the report will include information from July 1 through July 31. |
| The last full quarter | The last standard quarter that completed before the report running. For example, if you run the report on Tuesday, August 12, the report will include information from April 1 through June 30. |
| The last full day | The last day that completed before the report running. For example, if you run the report at 2 a.m. on Tuesday, August 12, the report will include information from August 11. |

#### See Also

- [Email Studio Reports in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_email_studio_reports.htm&language=en_US)