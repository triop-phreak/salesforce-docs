---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28fc9d247f9ea94c4a803a92a429ea809eae132f305383ae12878529ea7f60af
title: Prepare Your Org (Omnistudio Foundation Package and Standard Data Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_migrate_phase1_step1_prep_org_foundation_std_dm_to_std_runtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_phase1_step1_prep_org_foundation_std_dm_to_std_runtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccf535a672576370bfb28566054b527f32f8f8b6d7c043d13da65f9250c1498b
description: "Before starting the migration process, prepare your org by completing these steps:"
products:
  - Omnistudio
release: "264"
---
# Prepare Your Org (Omnistudio Foundation Package and Standard Data Model)

Before starting the migration process, prepare your org by completing these steps:

1. Create dedicated development and testing sandboxes: Set up a development org and a testing sandbox from your production org. Perform the migration in the development org, then push the changes to the testing sandbox. See [Sandboxes for Omnistudio Migration](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_prepare_sandbox_orgs.htm&language=en_US&type=5) and [Sandbox Licenses and Storage Limits by Type](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_environments.htm&language=en_US&type=5).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important We recommend creating the development and testing sandboxes at the same time so that there is no difference in the metadata in both sandboxes. This avoids any deployment issues.
2. Upgrade your sandboxes: For a smooth migration and to avoid any version related issues, upgrade your development and testing sandboxes to the latest Vlocity Industries managed package (CME, INS, PS) version Winter ‘26 or later.
    
    See Omnistudio managed package versions:
    
    - [Omnistudio Installation and Upgrade](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_release_summary_for_installation_and_upgrade.htm&language=en_US&type=5)
    - [Omnistudio Managed Package Releases](https://help.salesforce.com/s/articleView?id=xcloud.000394906&language=en_US&type=5)
    
    See Salesforce Industries Cloud versions:
    
    - [Industries Communications, Media and Energy Major Release Summary](https://help.salesforce.com/s/articleView?id=ind.comms_industries_communications__media_and_energy_release_summary.htm&language=en_US&type=5)
    - [Insurance Release Summary](https://help.salesforce.com/s/articleView?id=ind.insurance_release_summary.htm&language=en_US&type=5)
    - [Omnistudio for Public Sector Solutions](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_setupandmaintain_psc.htm&language=en_US&type=5)
3. In the development sandbox, migrate your calculation logic to Business Rules Engine (BRE):
    
    - Migrate calculation procedures to expression sets in BRE.
    - Migrate calculation matrices to decision matrices in BRE.
    - After this transition, update your Omnistudio components to use the new BRE-based logic.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note Expression sets and decision matrices are part of BRE, not Omnistudio. BRE has its own setup and configuration requirements.
    
    See [Calculation Matrix and Procedure Migration to Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.migrating_calc_matrix_calc_procd.htm&language=en_US&type=5).
4. Identify deprecated components: Check your implementations to understand what [features are supported on Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_and_omnistudio_for_vlocity_products_and_features_support.htm&type=5&language=en_US). If your implementations contain deprecated components such as Intelligence Actions and OmniForm Actions, reconfigure your setup.
5. Baseline validation: Run a baseline validation by executing end-to-end integration flows, and then save the results for comparison and future validation.