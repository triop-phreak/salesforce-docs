---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 112a0cfcfadea2a7f3c95aa08b0c2768c4e49c745afa495a16a43c385d12b407
title: Addition of Care Program and Related Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_verify_care_program_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_verify_care_program_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3eabffbcce0640a6320cb9468ef2d36b39cc31b1f79757534b4fa6504cb692cf
description: Pharmacy Benefits Verification uses care program as the backbone of its operation. At its core, pharmacy benefits verification uses care programs, care program enrollees, and care program products.
products:
  - Life Sciences
release: "264"
---
# Addition of Care Program and Related Records

Pharmacy Benefits Verification uses care program as the backbone of its operation. At its core, pharmacy benefits verification uses care programs, care program enrollees, and care program products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

Use care programs to manage a variety of patient-centric programs designed for patient’s treatment. Care Program Enrollee represents a patient enrolled in a care program. Care Program Product represents a specific medication associated with the care program.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You must associate the care program product with the same care program that the care program enrollee is enrolled to.

Let’s look at an example where Charles Green is a patient who has diabetes and is prescribed to use the GlucoMagic medicine. First, create a Diabetes Management care program record. Then, create a care program enrollee record to enroll Charles Green in the Diabetes Management care program. Create a care program product record for GlucoMagic medicine, which is associated with the Diabetes Management care program.

To set up a care program, care program enrollee, and care program product, see [Create a Care Program and Add Related Records](https://help.salesforce.com/s/articleView?id=ind.admin_programs_create_program.htm&type=5&language=en_US).