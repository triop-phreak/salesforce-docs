---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad90f7dafafd3b6e0398856c4673a88b3d488513046d0076fbae94b1122f1b6b
title: New and Changed Objects in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_health_new_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_new_objects.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff21d35acef8383b6f8fa7c2a9e174110e42be6822135b87cddff952a18aeab8
description: Store and access more data with these new and changed Health Cloud objects.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New and Changed Objects in Health Cloud

Store and access more data with these new and changed Health Cloud objects.

## Home Health

Specify the frequency type of the coverage benefit associated with the home healthcare visit

Use the new FrequencyType field on the CoverageBenefit object.

Specify the total amount of the coverage benefit associated with the home healthcare visit

Use the new TotalBenefitAmount field on the CoverageBenefit object.

Specify the frequency type of the coverage benefit item associated with the home healthcare visit

Use the new FrequencyType field on the CoverageBenefitItem object.

Specify the frequency type of the plan benefit associated with the home healthcare visit

Use the new FrequencyType field on the PlanBenefit object.

Specify the total amount of the plan benefit associated with the home healthcare visit

Use the new TotalBenefitAmount field on the PlanBenefit object.

Specify the frequency type of the plan benefit item associated with the home healthcare visit

Use the new FrequencyType field on the PlanBenefitItem object.

## Integrated Care Management

Represent a junction between member plans and care plans. Define the problems, goals, and interventions in a care plan based on the patient's health plan coverage.

Use the new MemberPlanCarePlan object.

Represent a junction between member plans and medication statements. Associate the medications that a patient is currently taking or has taken in the past with their health plan coverage.

Use the new MemberPlanMedicationStmt object.

Represent a junction between puchaser plans and care programs. Define the care programs that are available under a purchaser plan such as employer-sponsored programs for managing chronic conditions.

Use the new PurchaserPlanCareProgram object.

#### See Also

- [_Salesforce Developer Guide_: Home Health](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_api_home_health.htm)
- [_Salesforce Developer Guide_: Integrated Care Management](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_dev_integrated_care_management.htm)