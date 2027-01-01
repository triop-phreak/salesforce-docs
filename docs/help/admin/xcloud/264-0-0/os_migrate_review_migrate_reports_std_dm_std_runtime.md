---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1c75e9e6d583505fab6e8cacc15c96f39d93af4ff17f79783bee1c5c222cc31
title: Review the Migration Reports (Vlocity Industries Managed Package or Omnistudio Foundation Package and Standard Data Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_migrate_review_migrate_reports_std_dm_std_runtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_review_migrate_reports_std_dm_std_runtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3775b36d1803dbe53ef42c99e6f106657f66c84fc4e8822c3b09fa64a8aa9b71
description: When you run the Omnistudio Migration Assistant in Migrate mode, it generates migration reports for Omniscripts, Flexcards, Data Mappers, Integration Procedures, Apex Classes, Omni Global Auto Numbers, FlexiPages, Experience Cloud Site Pages, Lightning Web Components, and Custom Labels. These migration reports highlight several key areas that require attention after migrating Omnistudio components.
products:
  - Omnistudio
release: "264"
---
# Review the Migration Reports (Vlocity Industries Managed Package or Omnistudio Foundation Package and Standard Data Model)

When you run the Omnistudio Migration Assistant in Migrate mode, it generates migration reports for Omniscripts, Flexcards, Data Mappers, Integration Procedures, Apex Classes, Omni Global Auto Numbers, FlexiPages, Experience Cloud Site Pages, Lightning Web Components, and Custom Labels. These migration reports highlight several key areas that require attention after migrating Omnistudio components.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Omni Global Auto Numbers are not supported if you are on Omnistudio Foundation Package.

The reports contain these migration statuses:

- **Successfully migrated**: The component is ready for migration without any manual updates.
- **Skipped**: The components are not migrated because these were marked as **Needs manual intervention** in the assessment report, and the identified issues were not manually resolved before migration. The Omnistudio Migration Assistant excluded these components from the migration process.
- **Failed**: These components are not migrated due to technical errors.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note If you have any components with **Failed** status, contact Salesforce Customer Support.

Review the Omnistudio migration reports for these Omnistudio components:

- Omniscripts Migration Report: Review the migration report for name changes.
- Flexcards Migration Report: Review the migration report for name changes, dependent Omniscripts, Integration Procedures, and Data Mappers in each Flexcard.
- Data Mappers Migration Report: Review the migration report for name changes, duplicate names, custom functions, and Apex classes in the Data Mappers.
- Integration Procedures Migration Report: Review the migration report for name changes, duplicate names, and dependencies on other Integration Procedures, Data Mappers, and remote actions.
- Apex Classes Migration Report: Review the migration report for Apex classes that use remote actions with their file reference, comments, and errors. It also shows the file diff of changes made to the Apex classes by Omnistudio Migration Assistant during migration.
- Omni Global Auto Numbers Migration Report: Review the migration report for the list of all the migrated Omni global auto numbers in your org.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note Omni Global Auto Numbers are not supported if you are on Omnistudio Foundation Package. It means that if you're on Omnistudio Foundation Package, the Omnistudio Migration Assistant does not migrate Omni Global Auto Numbers and Omni Global Auto Numbers do not appear in the migration reports.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note Omnistudio Migration Assistant does not remove special characters from the Omni Global Auto Number names during migration.
- FlexiPages Migration Report: Review the migration report to verify that components that previously used `<namespace>:vlocityLWCOmniWrapper` are replaced with Omnistudio standard wrappers. For example, `runtime_omnistudio:omniscript`. Component attributes such as name, type, subtype, and language are also updated automatically. It also updates references that use runtime\_omnistudio:omniscript, which contain special characters in type and subtype.
- Experience Cloud Site Pages Migration Report: Review the migration report to verify that components that previously used `<namespace>:vlocityLWCOmniWrapper` are replaced with Omnistudio standard wrappers. For example, `runtime_omnistudio:omniscript`. Component attributes such as name, type, subtype, and language are also updated automatically. It also updates references that use runtime\_omnistudio:omniscript, which contain special characters in type and subtype.
- Lightning Web Components Migration Report: Review the migration report to verify that Lightning Web Components that previously used a `<namespace>` are now replaced with the `c` namespace during migration. Additionally, check the report for `<runtimeNamespace>namespace</runtimeNamespace>` tags that are removed from the `*.js-meta.xml` files post-migration.
    
    LWCs that fall under these categories are not migrated and are excluded from the migration report:
    
    - Auto-generated Omniscript LWCs containing `Omniscript Auto-generated` in js-meta.xml: When you have an Omniscript in a managed package, activating it creates a backend LWC automatically. These auto-generated LWCs are not migrated.
    - Auto-generated Flexcard LWCs prefixed with `cf`: When you have an Flexcard in a managed package, activating it creates a backend LWC automatically. Flexcard LWCs that are prefixed with `cf` are not migrated.
    - Omniscript component directory prefixed with `Omniscript`: Omniscript LWCs with this prefix are not migrated.
    - Language variant directories suffixed with `MultiLanguage` or `English`: LWCs in directories with these suffixes are not migrated.
    - Utility component directory containing `Util`: LWCs in a directory containing `Util` are not migrated.
    - `lodash` library directory containing `lodash`: LWC directory or metadata that references `lodash` is not migrated.
    - Definition files containing `_def, definition, styleDefinition`: Definition files that `contain _def, definition,` or `styleDefinition` are not migrated.
- Custom Labels Migration Report: For labels that pass successfully, it only displays the total count rather than listing each label individually.