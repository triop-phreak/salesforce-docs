---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4ce61963315dde779fa682c873995fccf14dc13a3131149ae8de8695458e06c
title: Migrate to Omnistudio Standard Runtime by Using the Omnistudio Migration Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_os_migrate_using_oma.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_os_migrate_using_oma.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94ba8d787b9a1922943ea778f0a98ca7ab2127607f2781f3d363b3f322f7f20b
description: Automate and simplify your Omnistudio component migration with the new Omnistudio Migration Assistant, a Salesforce CLI plug-in. Migrate Flexcards, Omniscripts, Data Mappers, Integration Procedures, Global auto numbers, custom labels, and related objects, such as Apex classes and FlexiPages. You can migrate these components from the Vlocity Industries or Omnistudio Foundation packages with custom or standard data model to the Omnistudio standard runtime.
products:
  - Cross Cloud
release: "262"
---
# Migrate to Omnistudio Standard Runtime by Using the Omnistudio Migration Assistant

Automate and simplify your Omnistudio component migration with the new Omnistudio Migration Assistant, a Salesforce CLI plug-in. Migrate Flexcards, Omniscripts, Data Mappers, Integration Procedures, Global auto numbers, custom labels, and related objects, such as Apex classes and FlexiPages. You can migrate these components from the Vlocity Industries or Omnistudio Foundation packages with custom or standard data model to the Omnistudio standard runtime.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Use the Omnistudio Migration Assistant version 2.0.0-rc.59 or later.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Omnistudio Migration Assistant does not support migrating Omni Global Auto Numbers if you’re migrating from Omnistudio Foundation package and standard data model to the Omnistudio standard runtime.

**Where:** This feature is available in all Salesforce editions.

**Who:** This feature is available to Omnistudio customers who are migrating from Vlocity Industries managed package or Omnistudio Foundation package with custom or standard data model to the Omnistudio standard runtime.

**Why:** Use the Omnistudio Migration Assistant to streamline and accelerate your migration process. The Omnistudio Migration Assistant offers these key benefits:

- Automates complex migration tasks and reduces manual efforts.
- Ensures configuration consistency across environments.
- Replaces legacy wrappers with standard runtime wrappers.
- Updates namespace references and cleans record names automatically.
- Validates components with built-in checks and detailed assessment and migration reports.
- Identifies components that are ready for migration, require manual action, or are skipped or failed, all in one place.

**How:** To use the Omnistudio Migration Assistant, first install the tool using Salesforce CLI. Then, run the tool in Assess mode in your testing and production sandboxes to evaluate your org’s migration readiness and generate an assessment report. Carefully review the reports and resolve any issues identified. After you address all the pre-migration issues, run the tool in Migrate mode to automatically migrate your components to the standard data model and Omnistudio standard runtime. After the migration completes, review the migration reports to verify that your components are successfully migrated and are functioning as expected.

#### See Also

- [_Salesforce Help for Omnistudio for Managed Packages_: Migrate Your Components to Omnistudio Standard Runtime Using the Omnistudio Migration Assistant](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_omnistudio.htm&language=en_US)