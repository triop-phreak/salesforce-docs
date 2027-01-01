---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a36253ea7cf4f72faeae8471b349e65fe256b76559dfb671fa7a3d62db962edf
title: Enable an OAuth Plugin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/enable_oauth_plugin.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.enable_oauth_plugin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 572b00cce12573dedc84509f07d5fb9aea9298f173ede6933837d172c78b6b96
description: In an external client app, configurations are divided between settings and policies for each plugin. To add an external client app plugin, enable the plugin and configure the settings.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Enable an OAuth Plugin

In an external client app, configurations are divided between settings and policies for each plugin. To add an external client app plugin, enable the plugin and configure the settings.

This section describes an OAuth plugin to illustrate examples.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_important.png)

Important Any change a developer makes to the OAuth settings takes effect immediately and is distributed globally within 15 minutes.

The policies tab contains all of the fields that an org admin uses to configure the external client app for their unique situation. These policies are controlled by this admin whether an external client app is intended for use on the org where it was created or it is developed, packaged, and distributed to another org. Fields like session timeout, start URL, and permission sets are determined by the admin’s use case and are under their control.

The settings tab contains fields that define the structure of an external client app. This is where the basic information is configured and where plugins are enabled and configured.

- **[Configure the External Client App OAuth Settings](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_oauth_settings.htm&release=264.0.0&type=5)**  
    Configure the OAuth settings to set the structure of the local external client app.