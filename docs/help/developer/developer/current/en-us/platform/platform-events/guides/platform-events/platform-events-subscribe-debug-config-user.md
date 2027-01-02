---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43f27af72e8a8f0235f30f0db6b3d70d1c990129781aa9da17020496be22da73
title: Add a Trace Flag Entry for the Overridden User
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-subscribe-debug-config-user.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-debug-config-user.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88f83cad4b93475aae1a4dd96066803029dde2ec1250b00be073038e4bf2b73a
products:
  - Salesforce Platform
---

# Add a Trace Flag Entry for the Overridden User

To collect logs for an Apex trigger whose default running user is overridden, add a trace flag entry for the user in Setup.

1.  From Setup, in the Quick Find box, enter `Debug Logs`, then click **Debug Logs**.

2.  Click **New**.

3.  Keep the Traced Entity Type value of `User`.

4.  For Traced Entity Name, click the Lookup button, search for the user in the Lookup window, and select it.

5.  Select the time period to collect logs. The start and expiration dates default to the current date and time. To extend the expiration date, click the end date input box, and select the next day from the calendar.

6.  For Debug Level, click **New Debug Level**. Enter a name, such as `CustomDebugLevel`, and accept the defaults.

7.  Click **Save**.


## Next Steps

To collect logs for the user who publishes the events, add another trace flag entry for that user.

