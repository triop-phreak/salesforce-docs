---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb7edf636fe1e12dde2ecc30aa86abd86b054e480c0c2353eb17ffdf1dc91eb4
title: Run Masking Jobs with Flexible Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_data_mask_and_seed_flexible_masking_job_execution.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data_mask_and_seed_flexible_masking_job_execution.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f57ea33ece6bd902adb8616d4499683a4d1bf7767b60f953b63ebfe0d0b4f079
description: You now have more control over when to mask your data. With the new Data Mask and Seed (beta), you can manually run masking jobs or schedule them to run later. This flexibility helps you align data preparation with your team’s development cycles and maintenance windows.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Run Masking Jobs with Flexible Execution

You now have more control over when to mask your data. With the new Data Mask and Seed (beta), you can manually run masking jobs or schedule them to run later. This flexibility helps you align data preparation with your team’s development cycles and maintenance windows.

**Where:** This change applies to Lightning Experience in all editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Data Mask and Seed is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** The new Data Mask and Seed (beta) is available for commercial customers based in the AMER region beginning on April 9, 2026. During the beta period, a single Salesforce region serves all users. When the tool becomes Generally Available, Salesforce automatically redirects users to their closest Salesforce region.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Because of the region redirect, masking job history from the new Data Mask and Seed’s beta period isn’t available after the tool becomes Generally Available. If you decide to retain your masking job history from the beta period, document your job results before the general availability release.

**Who:** The new Data Mask and Seed (beta) is available to AMER region commercial customers, but not Government Cloud customers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note When the new Data Mask and Seed becomes Generally Available, it will also be available to Government Cloud customers.

**How:** During the beta period, the new Data Mask and Seed doesn’t automatically bypass workflows, triggers, or validation rules. Therefore, before running a masking job, manually turn off any necessary Salesforce automations and then re-enable them after job completion. The new Data Mask and Seed (beta) is available as a native, Salesforce app that requires no installation. In the App Launcher, search for and select **Data Mask and Seed (Beta)**.