---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c52d9cd2d546b3ef7143301c381e758f318a275de2521476d7d7d504faf1e1e
title: What’s New in Click Field Service Edge for Fuji MR18
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fse_whats_new_fuji_mr18.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fse_whats_new_fuji_mr18.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c93057a00140fe23e58560ab9fc66a12e6dde7bf7078fabcc6d379bb1969b8f
description: Learn about the new features and enhancements that are part of the Service Edge Fuji MR18 release.
products:
  - Field Service
release: "264"
---
# What’s New in Click Field Service Edge for Fuji MR18

Learn about the new features and enhancements that are part of the Service Edge Fuji MR18 release.

## Release Highlights

Fuji MR18 release focuses on improving product trust and providing the highest level of security.

As announced recently, Salesforce is retiring Click Field Service Edge. The official end-of-life date is December 31, 2026. Since the ClickSoftware acquisition in October 2019, Salesforce recommends migrating to the Salesforce Field Service product. Review Salesforce Field Service and contact your Account Executive to start planning the migration process. Field Service Edge documentation can now be accessed via the Salesforce portal.

For a list of known issues, see [Known Issues](https://help.salesforce.com/s/articleView?id=service.fse_known_issues.htm&release=264.0.0&type=5 "This page describes unresolved issues in the Service Edge system, as of the latest release. When an issue is resolved, it’s removed from the Known Issues table and added to the Resolved Issues table in the What’s New page of the specific release.").

From Fuji MR17, the product documentation is available in Salesforce Help.

## Platform

- **Enforcement of integration requests throttling**
    
    Open integration requests that last too long might impact the system's performance, stability, and overall availability. To avoid this situation the FSE server terminates connections to incoming integration requests that keep an open HTTP connection longer than 120 minutes. A 408 error code is returned to the calling application, with the “Request Timeout” message.
    
    ![Toggle on](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/toggle.png) Requires feature toggle on.

- **MS SQL Server upgrade**
    
    The current database server was upgraded to MS SQL 2019.
    
    ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/checkmark.png) This feature is available upon deployment.

- **Analytics service on Sandbox tenants**
    
    Access to the Analytics service on Sandbox tenants is limited to the preferred Sandbox tenant.
    
    ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/checkmark.png) This feature will be available in Fuji MR18 after deployment, upon announcement.

## Security and Trust

- **New MFA token delivery method by Google Authenticator app**
    
    Twilio’s text messaging service is planned to be decommissioned toward the end of the year. Use the new MFA token delivery method and transition from Twilio’s text messaging services to increase service stability and availability.
    
    ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/settings.png) Configure the Google Authenticator delivery method for MFA. See Configuring Multi-Factor Authentication in the FSE Administration and Configuration Guide.
- **TLS on integration servers in production environments**
    
    Improved integration security uses TLS infrastructure to meet the highest industry standards. This change doesn’t impact customers.
    
    ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/checkmark.png) This feature is available upon deployment.
- **File attachment retention policy change**
    
    Some customers retain file attachments for business purposes such as audits, safety information, a holistic view of service records, or completeness of work orders. To accommodate this need, the data retention policy for file attachments is extended to 180 days. This retention policy means, for example, that a file attachment placed in an AWS S3 designated bucket on July 1, 2024 will no longer be accessible in 2025.
    
    ![Toggle on](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/toggle.png) Requires feature toggle on. No user action is required.

## Mobile

**ClickMobile Touch App**

- **Bing Maps for ClickMobile Touch Windows users**
    
    The Bing Maps API is used for map visualization.
    
    ![Toggle on](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/toggle.png) Requires feature toggle on. No user action is required.
- A new ClickMobile Touch app for Android replaces the deprecated [Web SQL](https://developer.chrome.com/blog/deprecating-web-sql) with SQLite.
- Migration of Firebase Cloud Messaging: The API for sending push notifications is migrated to a new, more secure version. See [FCM V1 API](https://firebase.google.com/docs/cloud-messaging/migrate-v1).
- Resolved issues

**Service Edge Mobile App**

- Resolved issues

## Resolved Issues

Issues resolved in Fuji MR18.

   
| # | ID (Internal) | Issue Description | Solution Description |
| --- | --- | --- | --- |
| 1 | 245638 | Platform: The Purge agent doesn't purge the yearly intervals in calendars not connected to resources. | A new property was added to the Purge Objects and Collection agent. Adding to the Purge agent setting the property chkPurgeCalendarIntervalsNotByResource with the TRUE value purges also intervals unrelated to resources. |
| 2 | 256049 | Platform: Downloading a backup from a Mongo DB fails if the browser settings don't allow downloading multiple files. | A pop-up message warns the user if the browser blocks the download. |
| 3 | 255985 | Platform: In the Collection Database Usage view, the top panel displays an empty field for Total Usage if there’s no available data. | The Total Usage field now displays N/A if there’s no available data. |
| 4 | 255904 | Platform: When configuring the Task Completion report for the PDF Template you can only select All Task Types and not a specific task type. |   |
| 5 | 255898 | Platform: The tooltip for long entries isn't displayed in tabular views. |   |
| 6 | 245647 | Alert Center: When filtering domains, alerts from filtered-out domains are still displayed in the Alert Center. |   |
| 7 | 255816 | Schedule: When a user with read-only permissions tries to update a calendar interval, the change isn't saved but the UI shows the updated interval. |   |
| 8 | 256175 | Mobile: When uploading a URL of an HTML Container with an image in the Mobility studio, Android devices present an error with the URL instead of the image. |   |
| 9 | 259785 | Mobile (Touch): ClickMobile performance is degraded while a crew member updates a status. |   |