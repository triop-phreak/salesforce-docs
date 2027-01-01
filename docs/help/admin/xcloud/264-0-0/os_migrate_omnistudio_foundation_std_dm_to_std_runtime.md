---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bed4238c9a6af66aa73d1ee17d74de3ed85c76cdafed47f28a41f61804cdb95
title: Migrate Omnistudio Components from Omnistudio Foundation Package and Standard Data Model to the Omnistudio Standard Runtime
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_migrate_omnistudio_foundation_std_dm_to_std_runtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_omnistudio_foundation_std_dm_to_std_runtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 745320af7cc696c7f415759bebe2fa22ef98513441c73ab9ddb6569c4aaa665e
description: The Omnistudio migration process helps migrate components such as Flexcards, Omniscripts, Data Mappers, Integration Procedures, Apex classes, FlexiPages, Experience Cloud pages, Lightning web components (LWCs), and custom labels from the standard data model and Omnistudio foundation package to the Omnistudio standard runtime with Omnistudio Metadata setting enabled. The migration is performed using the Omnistudio Migration Assistant, which automates and streamlines the process to ensure a seamless transition to the standard runtime environment.
products:
  - Omnistudio
release: "264"
---
# Migrate Omnistudio Components from Omnistudio Foundation Package and Standard Data Model to the Omnistudio Standard Runtime

The Omnistudio migration process helps migrate components such as Flexcards, Omniscripts, Data Mappers, Integration Procedures, Apex classes, FlexiPages, Experience Cloud pages, Lightning web components (LWCs), and custom labels from the standard data model and Omnistudio foundation package to the Omnistudio standard runtime with Omnistudio Metadata setting enabled. The migration is performed using the Omnistudio Migration Assistant, which automates and streamlines the process to ensure a seamless transition to the standard runtime environment.

## Omnistudio Migration Assistant: Tasks Automated vs Manual

  
| Tasks | Migration Automated Using Omnistudio Migration Assistant? | Automated or Manual? |
| --- | --- | --- |
| [Migrate calculation procedures and calculation matrices to the Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.migrating_calc_matrix_calc_procd.htm&type=5&language=en_US) | No | Manual |
| Switch to the Standard Runtime | Yes | Automated |
| [Switch to the Standard Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_designer.htm&type=5&language=en_US) | No | Manual |
| [Deploy Custom Lightning Web Components](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&type=5&language=en_US) | No | Manual |
| Update References to Omnistudio Components After Migration | Yes | Automated |
| Update Remote actions | Yes | Automated |
| Migrate Omni Global Auto Numbers | Yes | Automated |
| Migrate Custom Labels | Yes | Automated |
| Migrate Custom LWCs | Yes | Automated |
| Update Lightning Pages | Yes | Automated |
| Update Community Pages | Yes | Automated |

## Limitations

- Data Mapper versioning: If your org has multiple versions of a Data Mapper, you cannot migrate to the Omnistudio standard runtime.

## Omnistudio Migration Workflow for Standard Data Model and Omnistudio Foundation Package to Omnistudio Standard Runtime

For a smooth and controlled migration, follow the Omnistudio migration workflow across development, testing, and production sandboxes. See [Sandboxes for Omnistudio Migration](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_prepare_sandbox_orgs.htm&language=en_US&type=5).

![oma\_migration\_workflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_oma_migration_workflow.png)

- Development sandbox:
    1. Prepare your org for the migration process.
    2. Run the Omnistudio Migration Assistant in the Assess mode to assess your Omnistudio components such as Omniscripts, Flexcards, Data Mappers, Integration Procedures, Apex Classes, Omni Global Auto Numbers, FlexiPages, Experience Cloud Site Pages, Lightning Web Components, and Custom Labels.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
        
        Note If your org is already on the standard data model with the Omnistudio Metadata API setting enabled, the Omnistudio Migration Assistant does not assess and generate assessment reports for the Omnistudio components such as Data Mappers, Omniscripts, Integration Procedures, and Flexcards. In this scenario, the Omnistudio Migration Assistant assesses only custom labels and the related objects such Apex, class, LWCs, and FlexiPages to resolve namespace and reference dependencies.
    3. Review the assessment reports generated for the components.
    4. Run the Omnistudio Migration Assistant in the Migrate mode to migrate the components and validate the results before moving them to your testing sandbox. This step helps detect early issues in a controlled environment.
- Testing sandbox:
    1. Prepare and deploy your validated components from the development sandbox.
    2. Run thorough validation tests to confirm the components are ready for migration. This step helps refine changes before migrating the components to the production environment.
- Production environment:
    1. Prepare and deploy the final validated components.
    2. After a successful validation, follow your organization’s release processes to roll out changes safely.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Omnistudio Build Tool and OmniOut are tools that are not part of the Omnistudio managed package and do not require migration.

## Who’s the Target Audience of this Document?

This document applies to customers who are migrating Omnistudio components such as Flexcards, Omniscripts, Data Mappers, and Integration Procedures from standard data model and Omnistudio foundation package to the Omnistudio standard runtime. This document also applies to customers who are migrating custom labels and related objects such as Apex classes, FlexiPages, Experience Cloud site pages, and Lightning web components (LWCs).

See [Does Your Org Use Custom or Standard Objects?](https://help.salesforce.com/s/articleView?id=xcloud.os_does_your_org_use_custom_or_standard_objects.htm&type=5&language=en_US), [Which Version of Omnistudio Do I have?](https://help.salesforce.com/s/articleView?id=xcloud.os_which_version_of_omnistudio_do_you_have.htm&type=5&language=en_US), and [Difference Between Omnistudio and Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_differences_between_omnistudio_and_omnistudio_for_vlocity.htm&type=5&language=en_US).

If your org has multiple versions of a Data Mapper, you cannot migrate to the Omnistudio standard runtime.

- **[Migration Phase 1: Development Sandbox (Omnistudio Foundation Package and Standard Data Model)](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_omnistudio_phase1_dev_sb_foundation_std_dm_std_runtime.htm&release=264.0.0&type=5)**  
    In Phase 1, prepare your development and testing sandboxes, upgrade to the required managed package versions, and provision licenses. Migrate calculation logic to Business Rules Engine. Next, run the Omnistudio Migration Assistant in Assess mode to identify issues and confirm readiness. After resolving any manual interventions, run the tool in Migrate mode to move components and related objects to the Omnistudio standard runtime. Finally, validate the migration by reviewing reports, updating integrations, and testing business workflows in your sandboxes.
- **[Migration Phase 2: Testing Sandbox (Omnistudio Foundation Package and Standard Data Model)](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_phase2_test_sb_foundation_std_dm_std_runtime.htm&release=264.0.0&type=5)**  
    Deploy the changes you made in the development sandbox to the testing sandbox. Test them in your business workflows. After you complete phase 2, your changes are ready for deployment to production.
- **[Migration Phase 3: Production Environment (Omnistudio Foundation Package and Standard Data Model)](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_phase3_prod_env_foundation_std_dm_std_runtime.htm&release=264.0.0&type=5)**  
    Use your existing production deployment process to prepare your production environment and deploy the changes you tested in the testing sandbox. Test your business workflows. After you complete phase 3, follow your release process to push the migration changes to your production org.