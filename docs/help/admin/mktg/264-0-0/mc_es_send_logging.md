---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c9f7afaa35fa5f04ff78dcf2ad13bf01f2e4dbffb970cca4fb9a698918b90fc
title: Send Logging in Email Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_send_logging.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_send_logging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f905725d179391510ed7dc70b8955e4bc760d2185e63b447a56f2e4e7aeda52
description: Use send logging in Email Studio to obtain run-time information about email send attributes for use in reports and data extracts. You can also use information in your send log to provide information for highly available clicks. Send logging gives you access to data not available via standard tracking functions. You can specify how long that information remains available depending on your data retention needs.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Send Logging in Email Studio

Use send logging in Email Studio to obtain run-time information about email send attributes for use in reports and data extracts. You can also use information in your send log to provide information for highly available clicks. Send logging gives you access to data not available via standard tracking functions. You can specify how long that information remains available depending on your data retention needs.

To use send logging, create a data extension using the send logging template. Each account can use one template and data extension for email messages and one template and data extension for SMS messages. Each data extension includes required fields with values used to identify the send, subscriber, and other information. To keep additional information in the send logging data extension, create a column in the data extension to contain it. The column names in the send logging data extension must match the attributes or field names in the sendable data extensions to log values.

Run a query activity in Automation Studio on the send logging data extension to return report data on the information contained in that data extension.

Use AMPscript to determine the context for displayed content and pull information from a send logging data extension related to that context. For example, you can display different content depending on whether that content displays in an email or a web page. Specify a context to use values obtained via send logging. The send log data extension only logs information from user-initiated sends, triggered sends, and A/B test sends.

Your account must use the send logging and data extension features. Contact your relationship manager for more information about enabling these features.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note To record Content Builder test sends, contact your relationship manager to enable this functionality.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_important.png)

Important Create all Send Log Data Extensions with Data Retention enabled and with the option to delete Individual Records selected. For more information, see [Manage Policies for an Email Studio Data Extension](https://help.salesforce.com/s/articleView?id=mktg.mc_es_manage_de_policies.htm&release=264.0.0&type=5 "If you have this feature enabled in Email Studio, the admin user for your account can allow or disallow users to delete a data extension, modify existing fields in a data extension, or add more fields to a data extension. Even if a user’s permission allows them to delete or update data extensions, the change control policy takes precedence over their permissions. If all users permissions for the account are set to deny for deleting data extension and deny for updating a data extension, the change control policy doesn’t need to be configured. Contact your account administrator if you would like to activate this feature.").

- **[Create an SMS Send Logging Data Extension](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_sms_sendlogging_de.htm&release=264.0.0&type=5)**  
    Create a data extension in Email Studio to store SMS send log data.
- **[Create a Push Notification Send Logging Data Extension](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_push_sendlog.htm&release=264.0.0&type=5)**  
    The send log stores data about each of your sends in a data extension. Only push notifications and inbox messages are included in the MobilePush (in Marketing Cloud Engagement) send log. You can use send log data in reports and other data extracts.
- **[Create an Email Send Logging Data Extension](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_email_sendlogging_de.htm&release=264.0.0&type=5)**  
    Create a data extension in Email Studio to store email send log data.
- **[Enable Send Logging for a User-Initiated or Triggered Send](https://help.salesforce.com/s/articleView?id=mktg.mc_es_enable_sendlogging_useror_triggered.htm&release=264.0.0&type=5)**  
    Enable send logging in Email Studio to track user-initiated and triggered send data in a Marketing Cloud Engagement data extension.
- **[Send Logging Best Practices and Tips](https://help.salesforce.com/s/articleView?id=mktg.mc_es_send_logging_best_practices.htm&release=264.0.0&type=5)**  
    Here’s a list of best practices for send logging in Marketing Cloud Engagement. Follow all general data extension best practices for send logging data extensions as well.