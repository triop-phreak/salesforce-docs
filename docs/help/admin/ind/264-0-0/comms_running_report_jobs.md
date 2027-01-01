---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eed9eab9cc53b3b92f844f0d284980b6f140ebb6c2440c9596e373674f11a45b
title: Running Report Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_running_report_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_running_report_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7abf854f7b87057775e555b0f14f25dd42b4209f372fbcbd9d46d4c3a2b3229b
description: To design commercial and technical catalog products that comply with TM Forum standards, you should configure offers and specifications according to the Offer Spec Realization feature introduced in CME Winter ’20. This feature contains product configurations to ensure catalog entities are correctly structured.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Running Report Jobs

To design commercial and technical catalog products that comply with TM Forum standards, you should configure offers and specifications according to the Offer Spec Realization feature introduced in CME Winter ’20. This feature contains product configurations to ensure catalog entities are correctly structured.

To run Offer Spec Maintenance report jobs:

1. Click the **All Tabs** button ![All Tabs button in Salesforce Classic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_alltabsbutton.jpg), or click the App Launcher ![App Launcher button in Lightning Experience.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_applauncher.jpg) and then click the **Vlocity CME Admin** app.
2. Click Vlocity CMT Administration.
3. Under Admin Console, click Report Jobs.
4. Next to the Report job that you want to run, click Start.

- **[Audit Product Structure](https://help.salesforce.com/s/articleView?id=ind.comms_audit_product_structure.htm&release=264.0.0&type=5)**  
    To determine whether your offers are properly configured and comply with TM Forum standards, you can run the Audit Product Structure job. This job produces a report that lists commercial products that have embedded products with mismatched Specification Type values. The job emails a report to your account. Use this report to correct or update existing commercial products.
- **[Pre-Import Validate VersioningDate](https://help.salesforce.com/s/articleView?id=ind.comms_pre_import_validate_versioningdate.htm&release=264.0.0&type=5)**  
    Used before importing products from other orgs, this report checks that the product data to be imported has valid versioning dates. The global keys must be the same across the two orgs. It validates each product version’s date range against dates on line items in the org. It then sends an email with a list of products to be imported whose versioning dates are invalid.