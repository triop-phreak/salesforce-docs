---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 787d59e98e2afabae4c649f6e8fadf5ff285413f38183d1552fe0ba3463c7345
title: Manage Financial Aid Data with the Education Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_edu_financial_aid_education_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_edu_financial_aid_education_data_kit.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7187d8c02c8f6d11748829fa6bd42c1d14741373845e010897d43c9cb29901c0
description: Establish a centralized data management system for student financial aid records using Education Data Kit, which includes seven new Data Model Objects (DMOs). The new DMOs solve the problem of fragmented financial aid data, providing students and staff a unified view to help with financial aid decisions. Use the DMOs with the new financial aid insights Lightning web components to enable users to track the status of applications and disbursements at a glance.
products:
  - Cross Cloud
release: "262"
---
# Manage Financial Aid Data with the Education Data Kit

Establish a centralized data management system for student financial aid records using Education Data Kit, which includes seven new Data Model Objects (DMOs). The new DMOs solve the problem of fragmented financial aid data, providing students and staff a unified view to help with financial aid decisions. Use the DMOs with the new financial aid insights Lightning web components to enable users to track the status of applications and disbursements at a glance.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions where the Education Cloud license and the applicable Data 360 add-on license are enabled.

**When:** The new data model objects are generally available starting in August 2026.

**How:** In Data 360, populate the following DMOs with your institutional data:

- **Learner Financial Aid Application:** Represents an application that a learner has submitted for the purpose of financial aid such as a scholarship, loan, or grant application, or the Free Application for Student Aid (FAFSA).
- **Benefit Disbursement Period:** Represents the period of time that a disbursement is applicable to.
- **Learner Financial Aid Standing:** Represents a learner's academic standing.
- **Learner Cost Summary:** Represents the total estimated costs for a given learner and benefit disbursement period.
- **Learner Cost Item:** Represents a line item that is part of a learner's total estimated costs such as tuition, housing, and transportation fees.
- **Benefit Disbursement Hold:** Represents a hold on a benefit disbursement.
- **Required Document:** Represents a document that's required for a given benefit assignment.

#### See Also

- [_Salesforce Help_: Financial Aid Data Model Objects (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_financial_aid_data_model_objects.htm&language=en_US)
- _Salesforce Help_: Set Up Data 360 for Education: Financial Aid (can be outdated or unavailable during release preview)