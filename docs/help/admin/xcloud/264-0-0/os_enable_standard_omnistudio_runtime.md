---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0902b2c3776e58ddde41f54994416aa564b4650e3c5e417fb040871147010352
title: Disable the Managed Package Runtime and Deploy Custom Lightning Web Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_enable_standard_omnistudio_runtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f6c1f3bf194f7d8514d6682e37bd7e471fef24e9646769675ae5f099fd66e0c
description: If you migrate from Omnistudio for Managed Packages to Omnistudio, disable the Managed Package Runtime setting. Before you disable this setting, ensure that all Flexcards and Omniscripts in use that are key to your business processes are supported in standard objects. If you add or edit an Omniscript or Flexcard after disabling this setting and use custom components to load these Omniscripts or Flexcards in Lightning App Builders and communities, the changes won’t be reflected unless you replace them with standard components. To update your existing Flexcards and Omniscripts in Lightning App Builders and communities without using the standard components, enable the Deploy Custom Lightning Web Components setting.
products:
  - Omnistudio
release: "264"
---
# Disable the Managed Package Runtime and Deploy Custom Lightning Web Components

If you migrate from Omnistudio for Managed Packages to Omnistudio, disable the Managed Package Runtime setting. Before you disable this setting, ensure that all Flexcards and Omniscripts in use that are key to your business processes are supported in standard objects. If you add or edit an Omniscript or Flexcard after disabling this setting and use custom components to load these Omniscripts or Flexcards in Lightning App Builders and communities, the changes won’t be reflected unless you replace them with standard components. To update your existing Flexcards and Omniscripts in Lightning App Builders and communities without using the standard components, enable the Deploy Custom Lightning Web Components setting.

Before you begin:

- Review the phases of the migration process to Omnistudio from Omnistudio for Managed Packages, making sure to confirm support for the features you need in Omnistudio and your Salesforce Industries cloud. See [Migration Process from Omnistudio for Managed Packages to Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_omnistudio_custom_objects_to_standard_objects.htm&type=5&language=en_US).
- If you use the Salesforce Industries Communications, Media, and Energy (CME) package, verify that the standard runtime supports each component you use. Check each component’s Omnistudio Standard Runtime certification status in [Communications, Media, and Energy (CME) Support for Omnistudio Standard Runtime](https://help.salesforce.com/s/articleView?id=ind.cme_support_for_omnistudio_standard_runtime.htm&language=en_US).
- Ensure that field-level security (FLS) is explicitly set for **Omni Process Compilation** (Read, Edit), **Omni Data Transformation** (Read), and **Omniscript Saved Sessions** (Read, Edit) on all user profiles that run Omnistudio components. Standard runtime enforces stricter FLS than the managed package runtime; missing field permissions cause LWC compilation errors and component visibility issues.

1. In Setup, find and select **Omnistudio Settings**.
2. Disable **Managed Package Runtime**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_note.png)
    
    Note After you disable the managed package runtime setting, you shouldn’t re-enable it.
    
    Starting with Summer ‘25, when you migrate from the managed package runtime with standard data model to the Omnistudio standard runtime and disable the Managed Package Runtime setting, Omnistudio automatically converts all custom functions in the user-defined syntax to the standard syntax.
3. Redeploy your Flexcards and Omniscripts with a standard runtime wrapper by enabling the **Deploy Custom Lightning Web Components in Standard Runtime** setting.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_note.png)
    
    Note Standard components should be used whenever possible. Deploying should only be considered as a workaround when you need to update existing components and don’t want to add them as standard components.
    
    Depending on the number of Flexcards and Omniscripts, this redeployment can take from a few minutes to an hour to complete. To monitor the redeployment, find and select **Deployment Status** in Setup.

#### See Also

- [Differences Between Omnistudio and Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_differences_between_omnistudio_and_omnistudio_for_vlocity.htm&type=5&language=en_US)
- [Updates to Omnistudio Custom Functions](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_update_omnistudio_custom_functions_after_migration.htm&type=5&language=en_US)