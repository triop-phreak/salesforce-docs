---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e915248b8624ebb8dd2d4b8cd8bd5b5343959d0b5d45132eb6b84e082a59863
title: Report Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_report_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_report_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8350484010240429dd0ebc2b7e1f869ae6cfcfba64f972cfd8d214b4fb12a9db
description: A report activity defines the parameters for a report for use every time the report runs using the activity. You can also run reports outside of activities.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Report Activity

A report activity defines the parameters for a report for use every time the report runs using the activity. You can also run reports outside of activities.

You can create a report activity to run every standard report available in the application, and custom reports in your account.

## Properties

When you create the report activity, provide the name, external key, and description. These elements identify and describe the report in the application and API calls. You also select the report this activity runs.

## Parameters

The report parameters that appear when you create a report activity depend on the report that you select in the Properties section. The activity uses the values that you select in this section each time the activity runs the report.

## Report Results Delivery

When you create a report activity, specify how you receive the report:

- Save Report for FTP - This option saves the report to your organization's reports folder or imports folder on the enhanced FTP server. If you reimport the report later, such as part of a remarketing program, save the report in your imports folder. Specify the name of the file so you can retrieve the report when it is complete.
- Email the Report results - This option attaches the report to an email message. Specify the email address that receives the report, the subject line of the email, and a comment that appears in the body of the email.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note The Email Address field limits email addresses to 100 characters. Separate emails with a comma or semi-colon.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note Some email servers block large attachments. Select FTP delivery if the process creates a large report. Your account must use enhanced FTP to use reporting, regardless of whether you select the FTP option here.

## Results File Format

When you create the report activity, select a file type that the system uses for your report. The available file formats depend on the report:

- Data File (.csv)
- Excel spreadsheet (.xls)
- TIFF Image (.tif)
- Adobe (.pdf)
- XML (.xml)
- Web Archive (.mht)

## Create a Report Activity

Build a report in Email Studio with parameters and delivery settings you set.

1. Click **Interactions**.
2. Click **Report**.
3. Click **Create**.
4. Complete the Properties section:
    
    - Name - Use this name to identify the activity. Subscribers cannot see the name.
    - External Key - Use this value to identify the activity when using the API.
    - Description - Use this description to further identify the activity. Subscribers cannot see the description.
    - Report Name - The value you select determines the fields that appear in Parameters.
5. Complete the Parameters section. The values in this section vary depending on the report you select.
6. Complete the Report Results Delivery section.
7. Complete the Results File Format section.
8. Complete the Process Flow section.
9. Save the activity.