---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2549e2e2c92bbc21479bab9248c6eb6feaa17d39703045ef96f85e425fdd3fcc
title: Configure Error Handling in EDA
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_configure_error_handling_in_eda.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_error_handling_in_eda.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6977cc9c0c01b6442f1c9f26c830c714b7ab680a99fc7af0a840ca73186efbe
description: Set up how EDA handles and tracks errors.
products:
  - Education
release: "264"
---
# Configure Error Handling in EDA

Set up how EDA handles and tracks errors.

- **[Overview](https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_error_handling_in_eda.htm&release=264.0.0&type=5)**  
    Certain Education Data Architecture jobs, such as most Apex jobs, run asynchronously in the background so they don't impact critical processes.
- **[Error Handling Configuration Options](https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_error_handling_in_eda.htm&release=264.0.0&type=5)**  
    Configure asynchronous error handling using these settings from the Errors page in EDA Settings.
- **[Configure Error Tracking](https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_error_handling_in_eda.htm&release=264.0.0&type=5)**  
    To access errors stored after enabling the Store Errors setting, add the Error custom object to your Education Data Architecture app.

## Overview

Certain Education Data Architecture jobs, such as most Apex jobs, run asynchronously in the background so they don't impact critical processes.

Education Data Architecture includes error handling for these types of jobs, but the results aren't stored, by default. If you want to store the results of asynchronous jobs so you can view them at a time that's convenient for you, in EDA Settings, update the Error Handling setting.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)

Note For an example of the types of jobs you can monitor this way, go to the Scheduled Jobs tab in Setup and look for jobs that are Submitted By Education Data Architecture.

Education Data Architecture doesn't include error handling for code that runs synchronously because it can cause these types of problems:

- Masking errors for other applications: If the error handler catches the exception, the transaction succeeds from a platform perspective. But if the application doesn't know that the transaction failed, it won't retry it or take further action.
- Losing your save points: All of EDA's logic gets routed through the Trigger Handler dispatcher class. The run method is static, however a save point isn't static. This could mean that Trigger Handler runs get lost.
- Using up your DML limits: Every time you set up a save point, you consume a DML statement. Learn about Apex limits in [Execution Governors and Limits](https://developer.salesforce.com/docs/atlas.en-us.210.0.apexcode.meta/apexcode/apex_gov_limits.htm) in the Apex Developer Guide.

We recommend that you avoid generic error handling for synchronous jobs.

## Error Handling Configuration Options

Configure asynchronous error handling using these settings from the Errors page in EDA Settings.

Store Errors

Select to store errors on the Error object. To access stored errors, see [Configure Error Tracking](https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_error_handling_in_eda.htm&release=264.0.0&type=5 "To access errors stored after enabling the Store Errors setting, add the Error custom object to your Education Data Architecture app.").

Error Notifications

Select to post notifications to all System Administrators, a single user, or a Chatter Group when errors occur.

Error Handling

Select to allow error handling for asynchronous jobs, making it easier to see when scheduled jobs fail.

Debug Logging

Select to enable Salesforce support to view debug statements for managed packages.

## Configure Error Tracking

To access errors stored after enabling the Store Errors setting, add the Error custom object to your Education Data Architecture app.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/setup.png), then click **Setup**.
2. Enter Tabs in the quick find box, then select **Tabs**.
3. In the Custom Object Tabs section, click **New**.
4. Select Error as the Object, choose a tab style, and then click **Next**.
5. Set the tab visibility to Default On for your System Administrator profiles and Default Off for all other profiles. Then click **Next**.
6. Add the tab to the Education Data Architecture app. Deselect the Include Tab checkbox to clear any existing selections, then select the checkbox just for the Education Data Architecture app.
7. Save your changes.
    
    Now the Education Data Architecture app includes an Errors tab that you can use to review errors.