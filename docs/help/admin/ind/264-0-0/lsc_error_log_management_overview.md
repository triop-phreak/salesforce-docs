---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 476662a07c66785a712c2b82bf657b711ba37c65b00439a720e35dc4a2a4672a
title: Error Log Management in Life Sciences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_error_log_management_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_error_log_management_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d8918beb4818e77ab778c89e6203bb465f36d3abc95efbfa3026981a4466aff
description: Subscriber logs capture the errors and diagnostic messages that occur in Life Sciences Cloud so that you can review them and act on them. The logs give you visibility into problems that your users encounter, whether the problem happens during server-side processing or in the Life Sciences Cloud mobile app. Go to the Error Log Management tile in the Admin Console to view subscriber logs and control how long the log details are available.
products:
  - Life Sciences
release: "264"
---
# Error Log Management in Life Sciences

Subscriber logs capture the errors and diagnostic messages that occur in Life Sciences Cloud so that you can review them and act on them. The logs give you visibility into problems that your users encounter, whether the problem happens during server-side processing or in the Life Sciences Cloud mobile app. Go to the Error Log Management tile in the Admin Console to view subscriber logs and control how long the log details are available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## What Subscriber Logs Capture

A subscriber log records a single error or diagnostic message along with details that help you investigate it, such as the message text, an error code, the date and time, the user who encountered it, and where in the process the message originated. Each log also has a log level that indicates the severity of the message: Error, Exception, Warn, Info, Debug, or Verbose.

Subscriber logs are stored in your org so that you and your users can review them. You control how long they're kept by setting a retention window on the Log Settings page. Because logs accumulate over time, keep the retention window appropriate for how you monitor your org

## Where Subscriber Logs Come From

Subscriber logs originate in two places, shown by each log's origin type. Logs with an origin type of SFDC are created during server-side processing in your org. Logs with an origin type of Mobile are created in the Life Sciences Cloud mobile app and uploaded when the app syncs.

For logs that originate on a mobile device, the log also shows the device type—iPhone, iPad, or Android—so that you can isolate issues that your field reps encounter on a specific kind of device. Currently the Life Science Cloud mobile app is only available on iPad.

## Manage Subscriber Logs from the Admin Console

Use the Logs page to review and filter the logs that your org has recorded. Use the Log Settings page to set the retention window that governs when logs are automatically deleted.

Access both pages from the Error Log Management tile in the Admin Console. Users require the Manage Life Sciences Error Logs user permission to view and manage subscriber logs. Users without that permission receive an access error. The permission is part of the Life Sciences Commercial Admin permission set.

- **[View and Filter Subscriber Logs](https://help.salesforce.com/s/articleView?id=ind.lsc_error_log_management_view_logs.htm&release=264.0.0&type=5)**  
    Review the errors and diagnostic messages recorded in your org on the Logs page in the Admin Console. Filter the list by criteria such as the log level, date, user, device type, and error source to find the logs that you need.
- **[Configure Subscriber Log Retention](https://help.salesforce.com/s/articleView?id=ind.lsc_error_log_management_configure_log_settings.htm&release=264.0.0&type=5)**  
    Control how long Life Sciences Cloud retains subscriber logs by setting the retention window on the Log Settings page in the Admin Console.