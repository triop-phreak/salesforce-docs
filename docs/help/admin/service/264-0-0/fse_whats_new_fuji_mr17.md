---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af7b4e689a552b95c1b0717f5246741c55c8f1d06915bbb105395763fa3dd4c4
title: What’s New in Click Field Service Edge for Fuji MR17
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fse_whats_new_fuji_mr17.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fse_whats_new_fuji_mr17.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43cc70b96ca76a18749ef7be50ca713d7cecb6dcdae7bc3cc7b2b510e757bae2
description: Learn about the new features and enhancements that are part of the Service Edge Fuji MR17 release.
products:
  - Field Service
release: "264"
---
# What’s New in Click Field Service Edge for Fuji MR17

Learn about the new features and enhancements that are part of the Service Edge Fuji MR17 release.

## Release Highlights

The Fuji MR17 release focuses on improvements in product trust and providing the highest level of security.

In this release, we focus on the ability to use a new method for delivering the MFA token required as part of the login process for customers who don’t use Single-Sign-on (SSO). The method of delivery is based on the Google Authenticator mobile app and requires a prior installation of the app and a one-time short registration process.

For a list of issues resolved in this release, see [Resolved Issues](https://help.salesforce.com/s/articleView?id=service.fse_whats_new_fuji_mr17.htm&release=264.0.0&type=5).

For a list of known issues, see [Known Issues](https://help.salesforce.com/s/articleView?id=service.fse_known_issues.htm&release=264.0.0&type=5 "This page describes unresolved issues in the Service Edge system, as of the latest release. When an issue is resolved, it’s removed from the Known Issues table and added to the Resolved Issues table in the What’s New page of the specific release.").

From Fuji MR17, the product documentation is available in Salesforce Help.

## Schedule

- **Handling lunch break changes made by relocated field resources**
    
    When a relocated field resource updates the lunch break start time to accommodate a one-time change, the lunch break appears accurately in the Gantt, presenting the updated availability of the resource to the Dispatcher.
    
    ![Toggle on](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/toggle.png) Requires feature toggle on.

## Platform

- **Clustering outgoing messages**
    
    You can configure the Integration Manager to cluster outgoing messages according to any numeric dictionary property of any object, in addition to the Task and Engineer objects. See Configuring Integration Manager Options in the FSE Administration and Configuration Guide.
    
    ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/checkmark.png) This feature is available upon deployment.

## Security and Trust

- **MFA token new delivery method**
    
    To increase the success rate of users trying to log in with MFA and reduce the integration with Twilio’s text messaging, an additional method of token delivery can be used. The new method is available for all Field Service Edge clients, apart from the Service Edge Mobile app.
    
    ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/settings.png) To use this feature, you must configure the Google Authenticator delivery method for MFA. See Configuring Multi-Factor Authentication in the FSE Administration and Configuration Guide.
- **Data collection aggregation view—monthly usage graphs**
    
    New graphs illustrate a monthly aggregation of the sizes of all objects within the tenant's database for the current year. These graphs indicate, for each month, the minimum, maximum, and median sizes, enabling administrators to monitor and manage the size of data objects appropriately.
    
    ![Toggle on](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/toggle.png) Requires feature toggle on.
- **User license usage view**
    
    A modification was implemented to extend the visibility timeline for users with no recent activity to 90 days. This enhancement provides admin users with an extended period to gain a better understanding of the actual license usage.
    
    ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/checkmark.png) This feature is available upon deployment.
- **Agent time exceeded usage alert (Sandbox)**
    
    To maintain a sustainable product, a new daily awareness message informs the administrator when the overall agent time exceeds the allowed limit.
    
    ![Toggle on](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/toggle.png) Requires feature toggle on.

## Mobile

**ClickMobile Touch App**

- A new ClickMobile Touch app for Android, iOS, and Windows 10 supports the functionality related to the Google Authenticator app.
- Resolved issues

**Service Edge Mobile App**

- Resolved issues

## Resolved Issues

Issues resolved in Fuji MR17.

  
| # | ID (Internal) | Description |
| --- | --- | --- |
| 1 | 244234 | Schedule: When creating or updating a Shape working area for territory planning the UI displays the preloader even though the action has finished successfully. |
| 2 | 244387 | Schedule: The recurring work shift in the Calendar is displayed on top of the single work shift. |
| 3 | 244394 | Logic: Scheduling a multi-stage task for two resources with the same start time fails when predictive travel is enabled. |
| 4 | 244428 | Platform: Can't update a resource's phone number if the new number includes "-" or "/". |
| 5 | 244661 | Schedule: The Refresh message in the Task list is in the wrong font. |
| 6 | 244933 | Mobile: In the Timesheet app, duplicate NA activities are sometimes created if the mobile resource uses two devices. |
| 7 | 245342 | Platform: The number of Total Active Licenses displayed in the UI isn’t accurate. |