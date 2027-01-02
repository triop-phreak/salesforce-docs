---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04d12647c9a9ef2c9858e5c30633f8d139376919a4aaa16f952df1f43ff82131
title: Add a Trace Flag Entry for the Default Automated Process User
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-subscribe-debug-autoproc.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-debug-autoproc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c77a8bfed2157ec7bc09a7e73f7c563887a56f625de0cefd6432313de0ec8494
products:
  - Salesforce Platform
---

# Add a Trace Flag Entry for the Default Automated Process User

To collect logs for an event subscription, add a trace flag entry for the Automated Process entity in Setup.

1.  From Setup, in the Quick Find box, enter `Debug Logs`, then click **Debug Logs**.

2.  Click **New**.

3.  For Traced Entity Type, select **Automated Process**.

4.  Select the time period to collect logs. The start and expiration dates default to the current date and time. To extend the expiration date, click the end date input box, and select the next day from the calendar.

5.  For Debug Level, click **New Debug Level**. Enter a name, such as `CustomDebugLevel`, and accept the defaults.

6.  Click **Save**.


## Next Steps

To collect logs for the user who publishes the events, add another trace flag entry for that user.

