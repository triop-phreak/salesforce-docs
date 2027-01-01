---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2854889233e47c891adb99cf2a009ab1469bb6977574e3e5ac5fa974531c8140
title: Sync Error and Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_sync_logging_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_sync_logging_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0acd527f6991293448f1f491d87566e38b30ae0a034841d6a277267cefbc0048
description: To prioritize issues that you encounter in Salesforce or mobile devices, identify and understand the severity of these issues.
products:
  - Consumer Goods
release: "264"
---
# Sync Error and Troubleshooting

To prioritize issues that you encounter in Salesforce or mobile devices, identify and understand the severity of these issues.

When an endpoint is called and an error is encountered, the request response that contains the error is sent to mobile devices. Based on the log level of the device, the logs that have higher or same severity are sent back to Salesforce. These messages appear in the Device Events Log page.

Types of log messages  
| Log Message | Description |
| --- | --- |
| Sync Log Messages | Log messages for download errors, upload errors, or sync failures. Since all Sync Log Messages are prefixed with the CGCloud namespace, you can use the Namespace filter in the Device Events Log page to search a Sync Log message. |
| Framework Log Messages | Messages that are logged from mobile devices. These log messages are displayed in the Device Events Log page. Framework Log Messages are prefixed with FW in the Event Code column of the Device Events Log page and have the CAS namespace. You can use the Namespace filter in the Device Events Log page to search a Framework Log message. |
| Mobile Log Messages | Messages encountered in mobile devices. To get additional information on these log messages, activate the Trace Mode for the mobile devices and request the information from the Device Details Edit page. Logs are shown based on the area selected for which the Trace Mode is activated. You can download the mobile log messages from the Request History section of the Device Details Edit Page using the Download Log option. |

You can delete any of the log messages from the Device Events Log page. You can use a filter to select specific messages and then delete the displayed messages. At a time, you can delete a maximum of 10,000 messages.

In addition to the log messages, from the Device Events Edit page, you can view the records that failed during a sync process.

- **[Sync Errors in CG Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.se_sync_error_mobile.htm&release=264.0.0&type=5)**  
    Find error codes, descriptions, and resolutions for sync errors in the CG Cloud offline mobile app.
- **[Troubleshooting Sync Errors](https://help.salesforce.com/s/articleView?id=ind.se_sync_troubleshooting.htm&release=264.0.0&type=5)**  
    Here’s a list of troubleshooting steps you can use to resolve sync errors.

#### See Also

- [Device Events Log](https://help.salesforce.com/s/articleView?id=ind.se_deviceeventslogs_overview.htm&language=en_US)