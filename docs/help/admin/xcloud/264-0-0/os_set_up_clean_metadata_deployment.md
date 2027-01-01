---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8451261baa1dc6248a61a71b30dcc9ca95f8719cfef6f14e2039999fd8ca4965
title: Set Up Clean Metadata Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_set_up_clean_metadata_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_set_up_clean_metadata_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3658739bf8517d10c52acb51de98fa226592176f14ade74ec7baadb619c4ed8
description: Turn on Clean Metadata Deployment from Omnistudio Settings in Setup. Turn it on in both the source org and the target org.
products:
  - Omnistudio
release: "264"
---
# Set Up Clean Metadata Deployment

Turn on Clean Metadata Deployment from Omnistudio Settings in Setup. Turn it on in both the source org and the target org.

**Before You Begin**

Before you turn on Clean Metadata Deployment, confirm that your org meets these requirements:

- Your org is on the standard runtime. If you're on the managed package runtime, migrate to the standard runtime first. See [Migrate Your Components to Omnistudio Standard Runtime Using the Omnistudio Migration Assistant](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_omnistudio.htm&type=5&language=en_US).
- Omnistudio Metadata is turned on in Omnistudio Settings.
- Omnistudio Data Mapper Versioning is turned on in Omnistudio Settings. If Omnistudio Data Mapper Versioning is turned off when you turn on Clean Metadata Deployment, it's turned on automatically.
- Salesforce recommends that you first turn on Clean Metadata Deployment in your test orgs and validate the deployment and runtime before you turn it on in other orgs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note A deployment from a source org that uses the new metadata to a target org that uses the legacy metadata isn't supported.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_important.png)

Important

- After you turn on Clean Metadata Deployment, all your Omnistudio artifacts are copied to new metadata. You can no longer use the legacy metadata types for retrieve or deploy operations. Use the new metadata types instead.
- After you turn on Clean Metadata Deployment, Salesforce recommends that you don't turn it off.
- After you turn on Clean Metadata Deployment, don't revert to the managed package runtime, because components that you created with the new metadata stop working.

1. From Setup, in the Quick Find box, enter Omnistudio Settings, and then select **Omnistudio Settings**.
2. Turn on **Clean Metadata Deployment** in both the source org and the target org.
    
    Salesforce sends a confirmation email when the setting is active. If activation fails, the email lists the errors to resolve. After you fix the errors, retry the activation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note To turn off Clean Metadata Deployment, contact Salesforce Customer Support. Salesforce recommends that you don't turn off the setting.