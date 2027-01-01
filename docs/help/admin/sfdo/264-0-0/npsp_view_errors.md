---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8eacd56b71e4d7aefe3bf8a39228f41f944854269acc06676c2fb9f814248ec
title: View NPSP Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_view_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_view_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f48fdc565016750f9e3133b72a4f5ccb9afab7e23125a723e55a387e4c928bd1
description: Use the error log in NPSP settings to learn more about issues in your org.
products:
  - Nonprofit
release: "264"
---
# View NPSP Errors

Use the error log in NPSP settings to learn more about issues in your org.

From the **NPSP Settings** tab, click **System Tools** | **Error Log**.A variety of information is provided for notification and debugging purposes when working with errors. The error log contains these fields:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note If you don't see the **NPSP Settings** tab in your org, you can find it in the App Launcher.

- **DateTime** \- The date and time that the error occurred.
- **Error Type** - The type of exception (error) that occurred.
- **Full Message** - The error message provided by the system.
- **Object Type** - Type of object on which the error occurred, if known.
- **Record URL** - A link to the record that caused the error, if available.
- **Stack Trace** - Stack trace for the thrown error, if available at runtime.

![Error Log screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/error_handling_errlog.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note NPSP errors will only be stored if Error Handling is enabled in **System Tools** | **Error Notifications**. See [Configure Error Handling](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_error_handling.htm&release=264.0.0&type=5 "In Nonprofit Success Pack, when you enable error handling, errors are centrally trapped, collected, and stored in a single location based on your preferences.") for more information.