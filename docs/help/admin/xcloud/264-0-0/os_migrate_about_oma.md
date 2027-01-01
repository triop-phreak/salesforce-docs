---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f8034805151042d63eb6a60d128ab3484ae82a27c3549b501efac9eaf86d0d6
title: About the Omnistudio Migration Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_migrate_about_oma.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_about_oma.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b51964ad2243ed8419c986759a3a2e477b13a3443afd1942591ae781b4d09b7e
description: The Omnistudio Migration Assistant is a Salesforce CLI plugin that helps automate the migration of Omnistudio components such as Flexcards, Omniscripts, Data Mappers, and Integration Procedures from the Vlocity Industries managed package or Omnistudio Foundation package runtime to the Omnistudio standard runtime. This process also helps you migrate custom labels, Omni Global Auto Numbers, and related objects such as Apex classes, FlexiPages, Experience Cloud site pages, Lightning web components (LWCs), and custom labels.
products:
  - Omnistudio
release: "264"
---
# About the Omnistudio Migration Assistant

The Omnistudio Migration Assistant is a Salesforce CLI plugin that helps automate the migration of Omnistudio components such as Flexcards, Omniscripts, Data Mappers, and Integration Procedures from the Vlocity Industries managed package or Omnistudio Foundation package runtime to the Omnistudio standard runtime. This process also helps you migrate custom labels, Omni Global Auto Numbers, and related objects such as Apex classes, FlexiPages, Experience Cloud site pages, Lightning web components (LWCs), and custom labels.

The Omnistudio Migration Assistant CLI supports two primary modes of operation:

- Assess mode:
    
    - Runs an analysis of all Omnistudio components in your org without modifying them.
    - Generates an assessment report based on the analysis.
    - Provides information about how migration impacts your Omnistudio components if you migrate them to the standard runtime, helping you assess the outcome in advance. The report provides information about the components that are ready for migration, require manual intervention, failed, and components with warnings.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important Always run the Omnistudio Migration Assistant in Assess mode before running the Migrate mode. This helps you understand the impact of the migration and avoid incomplete or incorrect migrations. Review the assessment report for any failed statuses and resolve them before proceeding with migration.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important If your org is already on the standard data model with the Omnistudio Metadata API setting enabled, the Omnistudio Migration Assistant does not assess and generate assessment reports for the Omnistudio components such as Data Mappers, Omniscripts, Integration Procedures, and Flexcards. In this scenario, the Omnistudio Migration Assistant assesses only the related objects such Apex, class, LWCs, FlexiPages, and Custom Labels to resolve namespace and reference dependencies.
- Migrate mode:
    - Performs the actual migration.
    - Automatically migrates the components from the managed package runtime or Omnistudio Foundation package runtime to the Omnistudio standard runtime.
    - Generates a migration report with information about the components that are migrated, skipped, and failed.

## Benefits

The Omnistudio Migration Assistant offers these key advantages for your migration process:

- Time-saving: Automates the migration, significantly reducing manual effort and minimizing the risk of human error.
- Standardization: Helps you align with the standard data model, enabling easier maintenance and smoother future upgrades.

By leveraging the Omnistudio Migration Assistant, you can ensure a more efficient and controlled migration, making the transition to the standard runtime as seamless as possible.