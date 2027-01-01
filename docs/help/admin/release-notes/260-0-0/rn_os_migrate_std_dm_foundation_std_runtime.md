---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c6b75ab2a337f9d934aa635984d192bd5a5431947de32964b27203c0e109a71
title: Seamlessly Migrate from Vlocity Industries Managed Package or Omnistudio Foundation Package with Standard Data Model to Omnistudio Standard Runtime by Using the Omnistudio Migration Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_os_migrate_std_dm_foundation_std_runtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_os_migrate_std_dm_foundation_std_runtime.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c618c38b4135ffd2c4caaf1326d392e48ec9e90728ce37acc865c6bdb157b55f
description: Automate and simplify your Omnistudio component migration with the new Omnistudio Migration Assistant, a Salesforce CLI plug-in. The tool helps you migrate your components such as Flexcards, Omniscripts, Data Mappers, Integration Procedures, Omni Global Auto Numbers, custom labels, and related objects such as Apex classes, FlexiPages, Experience Cloud pages, Lightning web components (LWCs) from the Vlocity Industries managed package or Omnistudio Foundation package with standard data model to Omnistudio standard runtime.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Seamlessly Migrate from Vlocity Industries Managed Package or Omnistudio Foundation Package with Standard Data Model to Omnistudio Standard Runtime by Using the Omnistudio Migration Assistant

Automate and simplify your Omnistudio component migration with the new Omnistudio Migration Assistant, a Salesforce CLI plug-in. The tool helps you migrate your components such as Flexcards, Omniscripts, Data Mappers, Integration Procedures, Omni Global Auto Numbers, custom labels, and related objects such as Apex classes, FlexiPages, Experience Cloud pages, Lightning web components (LWCs) from the Vlocity Industries managed package or Omnistudio Foundation package with standard data model to Omnistudio standard runtime.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Use the Omnistudio Migration Assistant version 2.0.0-rc.59 or later.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note The Omnistudio Migration Assistant doesn’t support migrating Omni Global Auto Numbers if you’re migrating from Omnistudio Foundation package and standard data model to Omnistudio standard runtime.

**Where:** This feature is available in all Salesforce editions.

**Who:** This feature is available to Omnistudio customers who are migrating from Vlocity Industries managed package or Omnistudio Foundation package with standard data model to Omnistudio standard runtime.

**Why:** Use the Omnistudio Migration Assistant to streamline and accelerate your migration process. The tool offers these key benefits:

- Automates complex migration tasks and reduces manual efforts.
- Ensures configuration consistency across environments.
- Replaces legacy wrappers with standard runtime wrappers.
- Updates namespace references and cleans record names automatically.
- Validates components with built-in checks and detailed assessment and migration reports.
- Identifies components that are ready for migration, require manual action, or are skipped or failed, all in one place.

**How:** To use the Omnistudio Migration Assistant, first install the tool by using Salesforce CLI. After installation, run the tool in Assess mode in your production and testing sandboxes to evaluate your org’s migration readiness and generate an assessment report. Carefully review the report and resolve any issues identified. After all pre-migration issues are addressed, run the tool in Migrate mode to automatically migrate your components to the standard data model and Omnistudio standard runtime. After the migration completes, review the migration reports to verify that your components were successfully migrated and are functioning as expected.

#### See Also

- [_Salesforce Help for Omnistudio_: Migrate Omnistudio Components from Vlocity Industries Managed Package and Standard Data Model to Omnistudio Standard Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_omnistudio_standard_data_model_to_standard_runtime.htm&language=en_US)
- [_Salesforce Help for Omnistudio_: Migrate Omnistudio Components from Omnistudio Foundation Package and Standard Data Model to the Omnistudio Standard Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_omnistudio_foundation_std_dm_to_std_runtime.htm&language=en_US)