---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb000093ef241e36f43e3747bebef724919799f2a4baa0f2905105163ced4955
title: Enable Omnistudio Data Mapper Versioning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnistudio_enable_dataraptor_versioning.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_enable_dataraptor_versioning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 521a2fb6de14d463f55afe239914d79f445cf8c689ef8f433c28d8423a4c77ac
description: Manage different versions of your Data Mappers by enabling the Data Mapper Versioning setting. Enabling this feature activates existing standard Data Mappers as version 1 and prevents the editing of active components to ensure consistency. Your implementation automatically uses the active version of a referenced Data Mapper. By default, the Data Mapper Versioning setting is disabled.
products:
  - Omnistudio
release: "264"
---
# Enable Omnistudio Data Mapper Versioning

Manage different versions of your Data Mappers by enabling the Data Mapper Versioning setting. Enabling this feature activates existing standard Data Mappers as version 1 and prevents the editing of active components to ensure consistency. Your implementation automatically uses the active version of a referenced Data Mapper. By default, the Data Mapper Versioning setting is disabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_note.png)

Note After you enable Data Mapper Versioning, you can't disable it.

Active components aren’t editable. If inconsistencies exist, such as multiple versions already present, an error occurs when enabling Data Mapper Versioning. You must resolve the issues indicated in the error message before enabling Data Mapper Versioning again. If you reference a Data Mapper that has no active version, running the component that executes the Data Mapper returns a “No active version” error.

Before You Begin

To enable Data Mapper versioning, first enable the **Omnistudio Metadata** setting. This process validates your component naming conventions and fails if any names are invalid. Make sure that the Data Mapper names are alphanumeric and don’t include spaces or special characters (for example, underscores).

1. Go to Setup in your org, enter Omnistudio Settings in Quick Find, and select **Omnistudio Settings**.
2. If you haven’t already enabled Omnistudio Metadata API support, turn on the **Omnistudio Metadata** setting. After this setting is enabled, it can’t be disabled.
3. Check your email for confirmation that you've successfully enabled Omnistudio Metadata. If it fails, check that none of your component names have spaces or special characters.
4. Turn on **Data Mapper Versioning** from the same Omnistudio Settings page.

After you enable Data Mapper Versioning, deploy Data Mappers with Salesforce CLI. Build Tool doesn’t support Data Mapper versioning. If you use Build Tool to deploy a versioned Data Mapper, the deployment fails with the error “Deactivate the Data Mapper before updating or deleting it.” See [Tool Considerations for Deploying Omnistudio Components](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_recommended_tool.htm&type=5&language=en_US).