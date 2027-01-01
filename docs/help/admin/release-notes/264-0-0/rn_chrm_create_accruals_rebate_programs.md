---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 382fabb1dfe1bea28f0e96a14ff5dc28db48b2010fa9f900e62460743b1726f9
title: Create Accruals that Align with Your Rebate Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_chrm_create_accruals_rebate_programs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_chrm_create_accruals_rebate_programs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e34f40c10ac0574acd6fbf749d4b2762dc272bdc17854549d09fb8a8f22f66f7
description: Model accruals that reflect real rebate programs instead of forcing them into a single calculation type. Calculate granular rebate accruals across different program structures, including flat, tiered, and growth-based calculations, powered by the Data Processing Engine (DPE) on Data 360. When a rate updates mid-period, accruals adjust automatically and the updated totals appear in the accruals summary for Finance to review.
products:
  - Cross Cloud
release: "264"
---
# Create Accruals that Align with Your Rebate Programs

Model accruals that reflect real rebate programs instead of forcing them into a single calculation type. Calculate granular rebate accruals across different program structures, including flat, tiered, and growth-based calculations, powered by the Data Processing Engine (DPE) on Data 360. When a rate updates mid-period, accruals adjust automatically and the updated totals appear in the accruals summary for Finance to review.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions where the Channel Revenue Management add-on and Data 360 are enabled. The add-on works with either Sales Cloud or Industry Anchor Sales licenses, and the relevant Data 360 license is required to use DPE on Data 360.

**Who:** This feature is available to users with the Rebate and Accruals Management Advanced permission set.

**How:** In Setup, enable the Rebate and Accruals Management Advanced preference, or set it up from Salesforce Go. Configure your accrual structure at the Rebate Program level, and use DPE on Data 360 to run high-volume accrual calculations.