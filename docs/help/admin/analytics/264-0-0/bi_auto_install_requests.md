---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a139f33003a682b8a076568b6753678710217dc51d0c874f5e3fb015583d4f4a
title: Auto-Install Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_auto_install_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_auto_install_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0282f9c7ef6f52c766de7fb5a55ae4834997b8719a0b333b72c0b271115568e6
description: Monitor and interact with auto-install requests on the Requests tab.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Auto-Install Requests

Monitor and interact with auto-install requests on the Requests tab.

![The Apps tab with 2 installed apps visible](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_auto_install_requests_tab.png)

Each auto-install request includes this information.

 
| Attribute Name | Description |
| --- | --- |
| **Name** | The name of the auto-install request. |
| **Type** | The type of auto-install request. The values are: App Create, App Update, App Delete, and Start Dataflow. |
| **Status** | The status of the auto-install request. The values include: Success, Failed, In Progress, Not Started, and Canceled |
| **Reason** | The failed reason of the auto-install request. For successful requests, the value is N/A. For failed requests, the failure reason is displayed. |
| **Created By** | The user who created the auto-install request. |
| **Created On** | The date and time the auto-install request was created. |
| **App** | The name of the auto-installed app. |

## Request Actions

Each auto-install request has an action menu accessible from the dropdown list icon ![Down arrow to open the Requests action menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi_auto_install_dropdown_icon.png). The request actions include:

- Open—Opens the associated installed app details. These details include all auto-install requests for the installed app, the most recent app logs for the installed app, and the details of the auto-install request described [here](https://help.salesforce.com/s/articleView?id=analytics.bi_auto_install_requests.htm&release=264.0.0&type=5).
- Delete App—Deletes the installed app. associated with the auto-install request.
- View Log—Displays the auto-install request log.
- Try Again—Runs the auto-install request for this installed app again.
- Cancel—Appears only when the auto-install request status is In Progress. Use this action to cancel long-running requests or when you don’t want app creation or upgrade to complete.

## Clean Stale Requests

To clean the list of auto-install requests of stale requests, click **Clean Stale Requests**. A stale auto-install request is a request that doesn’t have an installed app. Stale requests occur when app creation fails or when the installed app is deleted, either manually or by another auto-install request

## Search Requests

Use the search bar to search auto-install requests by app name.

## Filter Requests

Use the filter dropdown list ![Filter with arrow to open the Request filter menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_auto_install_filter_icon.png) to filter the auto-install request list by request status.

## Refresh Page

To update the statuses of the auto-install requests, click the Refresh icon ![Refresh arrow to reload the page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi_auto_install_refresh_icon.png).

## View Auto Request Details

After opening the auto-install request details from the **Open** action, you see the **Details** view.

![The auto-install request details screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_auto_install_request_details.png)

This view includes the auto-install request name, the request creation date and user, the user and date of the last modification, and the request status.

The auto-install request details describe the configuration settings and the variable values used for app creation and the request log. These details provide information necessary for troubleshooting requests and installed apps.

To see the requests for an individual app, on the home page, click the app name, and then select the **Requests** tab.

![The Requests tab for an individual auto-installed app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_auto_install_individual_request_details.png)