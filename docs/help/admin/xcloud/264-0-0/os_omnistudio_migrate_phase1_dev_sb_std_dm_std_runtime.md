---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b05d3d3d80ffc63acafc66e47a9c68846ab06fb23aab5ba0a2b6abceacd21c35
title: "Migration Phase 1: Development Sandbox (Vlocity Industries Managed Package and Standard Data Model)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnistudio_migrate_phase1_dev_sb_std_dm_std_runtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_migrate_phase1_dev_sb_std_dm_std_runtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 485daacc63c03f58a0305a8149131e230d5dca31f2eed353be2d1eb66fb40695
description: In Phase 1, prepare your development and testing sandboxes, upgrade to the required managed package versions, and provision licenses. Migrate calculation logic to Business Rules Engine. Next, run the Omnistudio Migration Assistant in Assess mode to identify issues and confirm readiness. After resolving any manual interventions, run the tool in Migrate mode to move components and related objects to the Omnistudio standard runtime. Finally, validate the migration by reviewing reports, updating integrations, and testing business workflows in your sandboxes.
products:
  - Omnistudio
release: "264"
---
# Migration Phase 1: Development Sandbox (Vlocity Industries Managed Package and Standard Data Model)

In Phase 1, prepare your development and testing sandboxes, upgrade to the required managed package versions, and provision licenses. Migrate calculation logic to Business Rules Engine. Next, run the Omnistudio Migration Assistant in Assess mode to identify issues and confirm readiness. After resolving any manual interventions, run the tool in Migrate mode to move components and related objects to the Omnistudio standard runtime. Finally, validate the migration by reviewing reports, updating integrations, and testing business workflows in your sandboxes.

- **[Prepare Your Org (Vlocity Industries Managed Package and Standard Data Model)](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_phase1_step1_prep_org_std_dm_std_runtime.htm&release=264.0.0&type=5)**  
    Before starting the migration process, prepare your org by completing these steps:
- **[Assess the Migration Readiness in Your Development Sandbox (Vlocity Industries Managed Package and Standard Data Model)](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_phase1_step2_assess_std_dm_std_runtime.htm&release=264.0.0&type=5)**  
    In the development sandbox, run the Omnistudio Migration Assistant in Assess mode to assess how the migration process impacts each Omnistudio component.
- **[Migrate Your Components in Your Development Sandbox (Vlocity Industries Managed Package and Standard Data Model)](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_phase1_step3_migrate_std_dm_std_runtime.htm&release=264.0.0&type=5)**  
    Migrate all your custom components from Vlocity Industries managed package and standard data model to Omnistudio standard runtime using the Omnistudio Migration Assistant. It overwrites any previously migrated components.
- **[Validate the Migration Completeness in Your Development Sandbox (Vlocity Industries Managed Package and Standard Data Model)](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_phase1_step4_validate_std_dm_std_runtime.htm&release=264.0.0&type=5)**  
    Validate whether the migration process is complete: