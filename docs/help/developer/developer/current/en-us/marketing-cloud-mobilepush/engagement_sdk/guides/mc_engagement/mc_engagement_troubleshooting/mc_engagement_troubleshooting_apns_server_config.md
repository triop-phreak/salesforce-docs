---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 230bd543421c6c34ff980451221ed051e6d384e42aed6d51116367b37054c7c3
title: Apple Push Notification Service Server Configuration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_apns_server_config.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_apns_server_config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7dbb68c7b74332be2178e0ee9ac845444c2e7f5e234b358fa54d5a832c570ba1
products:
  - Marketing Cloud Engagement
---
# Apple Push Notification Service Server Configuration

To ensure the proper configuration of your Apple Push Notification Service (APNs) connection and delivery of push notifications for different types of app builds (development or production), keep these points in mind.

- APNs Server Selection: If you select the **Development** option, Marketing Cloud Engagement attempts to contact the Sandbox APNs server, regardless of whether you use a `.p8` key or a `.p12` certificate. If you select the **Production** option, Marketing Cloud Engagement attempts to contact the Production APNs server.

- Apps Built Using Development Certificates: To send notifications only to those devices with apps on `Debug` configuration, select **Development** on the MobilePush Administration page in Marketing Cloud Engagement.

  ![The MobilePush Administration page in Marketing Cloud Engagement, showing the Development option selected for APNs.](https://developer.salesforce.com/media/quickstart/Provision-For-Push-iOS-p12-Development-Cert.png '{"class": "image-lg"}')

- Apps Built Using Production or Distribution Certificates: To send notifications only to those devices with apps on `Release` configuration, select **Production** on the MobilePush Administration page in Marketing Cloud Engagement.

  ![The MobilePush Administration page in Marketing Cloud Engagement, showing the Production option selected for APNs.](https://developer.salesforce.com/media/quickstart/Provision-For-Push-iOS-p12-Production-Cert.png '{"class": "image-lg"}')
