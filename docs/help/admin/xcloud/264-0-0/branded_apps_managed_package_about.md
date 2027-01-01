---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c89dd9cbcfed88bfed1d80a8f871e2b41e1efdcc1cec1211856391b525f6348d
title: About Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_managed_package_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_managed_package_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 272bb9392c6335ac35d5bd81dc4a9b351cc6f91638337d225070e5b6de1833a4
description: A managed package is a container that includes the components of a Salesforce application, and it’s a mechanism for installing apps in Salesforce orgs.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# About Managed Packages

A managed package is a container that includes the components of a Salesforce application, and it’s a mechanism for installing apps in Salesforce orgs.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important This topic only applies to Government Cloud customers, whose apps still use the legacy connected apps framework. The majority of Mobile Publisher customers, whose apps use the [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_eca_migration.htm&language=en_US) framework, don't need to request, install, or maintain managed packages to use Mobile Publisher.

After you have a draft of the Android and iOS versions of your Mobile Publisher app, it’s time to request a managed package. Salesforce creates a managed package for each Android and iOS app. A managed package is required for the Mobile Publisher app to function correctly.

The managed package includes components that help your app run properly. For example, push notifications won’t work unless you install the Mobile Publisher managed package in your Salesforce licensed orgs.