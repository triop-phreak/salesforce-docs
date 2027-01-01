---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c6795efea1d9580ec645e7dbb8078a3fc9a80641b12e876cee6ea841379e713
title: Custom Attributes for External Client Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/meta_custom_attributes_for_external_client_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.meta_custom_attributes_for_external_client_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bc8c51b12026aee7a78fece14aadee2505db33808bcf2759d276e673d572321
description: Use custom attributes to configure unique settings for an external client app. Create new attributes in the settings file, and they show up as developer defaults in the policies file when the app is deployed.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Custom Attributes for External Client Apps

Use custom attributes to configure unique settings for an external client app. Create new attributes in the settings file, and they show up as developer defaults in the policies file when the app is deployed.

External client app admin users can edit custom attributes in the policies file. These admin edits persist even when the app is updated.

- **[Configure a Custom Attribute for External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.meta_configure_custom_attributes_for_external_client_apps.htm&release=264.0.0&type=5)**  
    Edit the settings file to add a custom attribute. Each new attribute in the settings file creates a related attribute in the policies file at runtime.