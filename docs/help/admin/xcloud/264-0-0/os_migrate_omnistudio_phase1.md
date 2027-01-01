---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4124dc95e2845f3d124c6ee318d44a91be9c070f56550b57fa6005b3c3c38060
title: "Migration Phase 1: Development Sandbox (Vlocity Industries Managed Packages and Custom Data Model)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_migrate_omnistudio_phase1.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_omnistudio_phase1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 997dc94709830883822c90393f1f5e22fa0bf9e046f69fc04d39ebfa2be2e0dd
description: In phase 1, prepare your development and testing sandboxes by upgrading to the required managed package versions, provisioning necessary licenses, and enabling the Omnistudio Metadata API setting. Convert or rebuild any unsupported Angular components and migrate calculation logic to the Business Rules Engine. Next, run the Omnistudio Migration Assistant in Assess mode to identify issues and confirm readiness. After resolving any manual interventions, run the tool in Migrate mode to move components and related objects to the standard runtime. Finally, validate the migration by reviewing reports, updating integrations, and testing business workflows in your sandboxes.
products:
  - Omnistudio
release: "264"
---
# Migration Phase 1: Development Sandbox (Vlocity Industries Managed Packages and Custom Data Model)

In phase 1, prepare your development and testing sandboxes by upgrading to the required managed package versions, provisioning necessary licenses, and enabling the Omnistudio Metadata API setting. Convert or rebuild any unsupported Angular components and migrate calculation logic to the Business Rules Engine. Next, run the Omnistudio Migration Assistant in Assess mode to identify issues and confirm readiness. After resolving any manual interventions, run the tool in Migrate mode to move components and related objects to the standard runtime. Finally, validate the migration by reviewing reports, updating integrations, and testing business workflows in your sandboxes.

- **[Prepare Your Org (Vlocity Industries Managed Packages and Custom Data Model)](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_phase1_step1.htm&release=264.0.0&type=5)**  
    Before starting the migration process, prepare your org by completing these steps:
- **[Assess the Migration Readiness in Your Development Sandbox (Vlocity Industries Managed Packages and Custom Data Model)](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_phase1_step2.htm&release=264.0.0&type=5)**  
    In the development sandbox, run the Omnistudio Migration Assistant in Assess mode to assess how the migration process impacts each Omnistudio component.
- **[Migrate Your Components in Your Development Sandbox (Vlocity Industries Managed Packages and Custom Data Model)](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_phase1_step3.htm&release=264.0.0&type=5)**  
    Migrate all your custom components from Omnistudio for Vlocity to Omnistudio Standard using the Omnistudio Migration Assistant. It overwrites any previously migrated components.
- **[Validate the Migration Completeness in Your Development Sandbox (Vlocity Industries Managed Packages and Custom Data Model)](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_phase1_step4_validate.htm&release=264.0.0&type=5)**  
    Validate whether the migration process is complete:
- **[Post-Migration Manual Tasks](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_post_migrate_manual_tasks.htm&release=264.0.0&type=5)**  
    Perform these manual tasks after migration to resolve the issues: