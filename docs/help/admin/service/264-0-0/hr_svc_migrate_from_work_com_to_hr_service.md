---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00f10761212ab1fba73c6b2c7a55e8290b15f33bb7b8583167ef343f77c457a0
title: Migrate from Work.com to HR Service (For UEL Users)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_migrate_from_work_com_to_hr_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_migrate_from_work_com_to_hr_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbf276020b1adfab1ea9790e7ad72b8b8fcfb04bcfcb62c3f31d4c9e82893ecf
description: HR Service is a comprehensive redesign of Work.com. Migrating from Work.com to HR Service involves data migration from the Work.com data model to the HR Service data model. The migration retains the PUL-to-PUL user mapping. PUL (Platform User License) users are not migrated to UEL (Unified Employee License) users.
products:
  - Service Cloud
release: "264"
---
# Migrate from Work.com to HR Service (For UEL Users)

HR Service is a comprehensive redesign of Work.com. Migrating from Work.com to HR Service involves data migration from the Work.com data model to the HR Service data model. The migration retains the PUL-to-PUL user mapping. PUL (Platform User License) users are not migrated to UEL (Unified Employee License) users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- **[Migration FAQs](https://help.salesforce.com/s/articleView?id=service.hr_svc_migration_faqs.htm&release=264.0.0&type=5)**  
    Review common questions about migrating from Work.com to HR Service, including feature parity, licensing, phased rollout support, and data model behavior.
- **[Migration Prerequisites](https://help.salesforce.com/s/articleView?id=service.hr_svc_migration_prerequisites.htm&release=264.0.0&type=5)**  
    Follow these steps to add a custom field on the Account object.
- **[Migrate to HR Service](https://help.salesforce.com/s/articleView?id=service.hr_svc_migrate_to_hr_service.htm&release=264.0.0&type=5)**  
    Set up licenses, permissions, and migration tooling to migrate Work.com employee data to HR Service.
- **[Post Migration Checks](https://help.salesforce.com/s/articleView?id=service.hr_svc_post_migration_checks.htm&release=264.0.0&type=5)**  
    Platform User License (PUL) users and UEL users have different sharing behavior. Without the right controls, PUL users might edit cases they do not own or view internal case comments. Review the settings below to prevent unintended access. While validation is optional, we recommend completing these steps to ensure all features function as expected after the migration.