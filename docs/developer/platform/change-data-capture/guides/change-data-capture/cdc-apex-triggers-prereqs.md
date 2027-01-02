---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97b024a58ba44095f3977f09d9da2efe3f6044974d00e8b666ba560ca52747f7
title: Prerequisites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-apex-triggers-prereqs.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-apex-triggers-prereqs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39b54357c0438d51f0638b84ff99712fc8ba250772a8cb6600a503e12fc9b51a
products:
  - Salesforce Platform
---

# Prerequisites

Before subscribing to change events with an Apex trigger, set up debug logs and select the Account object for notifications.

## Set Up Debug Logs

To obtain debug logs for change event trigger execution, set up debug logs for the Automated Process entity.

1.  From Setup, enter `Debug Logs` in the Quick Find box, then select **Debug Logs**.
2.  Click **New**.
3.  For Traced Entity Type, select **Automated Process**.
4.  Select the time period to collect logs for and the debug level.
5.  Click **Save**.

## Enable Change Notifications for the Object

On the Change Data Capture page in Setup, enable change notifications for the Account object. See [Select Objects for Change Notifications in the User Interface](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-select-objects.md).

