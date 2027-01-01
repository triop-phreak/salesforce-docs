---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fce3ee6ff4f9f397ba53c5a294f43b336761983d76be7fa076596e117e7cd33f
title: Predictive Scoring for Referral Management Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_predictive_scoring_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62543681e3d6cba382544b0a3bfe95db38ca4679d47c0d620d08b171b45912a5
description: To fix a setup problem, find the installation phase that failed, and then apply the matching resolution.
products:
  - Health
release: "264"
---
# Predictive Scoring for Referral Management Troubleshooting

To fix a setup problem, find the installation phase that failed, and then apply the matching resolution.

The phases depend on one another in sequence, so fix the first phase that fails.

## Installation Phases

1. Readiness checks: Confirm that the Clinical Service Request DMO is mapped and has enough rows.
2. Training data transform: Builds the `ClinicalServiceRequestTrainingData` DMO.
3. Model container and setup.
4. Model training.
5. Model activation, which depends on **Train and Deploy** being on.
6. Scoring data transform: Builds the `ClinicalServiceRequestScoringData` DMO.
7. Writeback through Copy Field Enrichment: Puts the score in **Referral Score** on the clinical service request.

## Common Issues

 
| Issue | Resolution |
| --- | --- |
| **Phase 1:** The readiness check reports that the DMO isn't mapped. | The data kit isn't deployed, or its streams haven't run. Complete [Install the Health Cloud Scoring Data Kit](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_data_kit.htm&release=264.0.0&type=5 "To give the scoring model the clinical service request data it reads, deploy the Health Cloud Scoring data kit in Data Cloud."), and verify the mappings. |
| **Phase 1:** The readiness check reports too few records. | The DMO has fewer than 400 rows. Confirm that the streams ran. |
| **Phase 1:** The readiness check warns that the data has only one outcome. The warning doesn't block the installation. | Populate `IsAccepted`, or let requests move through statuses so that both outcomes appear. |
| **Phase 2:** The training transform shows errors or produces empty output. | An unmapped field can cause this issue. Check the required Clinical Service Request fields: Id, priority, start date, status, type, `IsAccepted`, and the Diagnostic Summary and Patient Health Condition IDs. The Diagnostic Summary Category and Patient Health Condition Severity fields are optional. |
| **Phase 2 or 5:** Every training label is 0 because `IsAccepted` is mapped as text instead of boolean. | The connector can ingest Health Cloud boolean values as text. To confirm the issue, count the rows where `ssot__IsAccepted__c = true`. A count of zero indicates the issue. To fix it, use the formula field from the Health Cloud Scoring data kit, or redeploy the current kit, and then stop and start the sync. The formula converts the values back to boolean and treats null or unexpected values as false. |
| **Phase 4:** Training shows a warning or produces a single-class model. | The label has only one class. Fix the mapping, confirm that both outcomes exist, and retrain the model. |
| **Phase 5:** The model stays in Activating. | The label usually contains only one value. Fix the mapping, confirm that the data has a mix of outcomes, and then reinstall the template or retrain the model. |
| **Phase 6:** The scoring DMO has no scores. | Confirm that **Train and Deploy** is on, the source fields are mapped, and no custom scoring filter excludes every record. |
| **Phase 7:** The Referral Score field doesn't exist. | The Copy Field Enrichment target mapping is missing. Create it with Clinical Service Request as the target, mapped to Referral Score. See [Turn On and Configure Score Writeback](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_configure_writeback.htm&release=264.0.0&type=5 "To show the score on each clinical service request, create a Copy Field Enrichment in Data 360 and give the integration user the Health Cloud permissions it requires."). To verify, query `FieldDefinition`. |
| **Phase 7:** The Referral Score field exists, but no scores arrive. | The integration user lacks Health Cloud access. Turn on **Manage Health Cloud** in the `sfdc_a360` permission set, assign the Health Cloud Platform permission set license to the `cloud@` user, and then stop and start the sync. See [Turn On and Configure Score Writeback](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_configure_writeback.htm&release=264.0.0&type=5 "To show the score on each clinical service request, create a Copy Field Enrichment in Data 360 and give the integration user the Health Cloud permissions it requires."). |
| A configuration is stuck and you can't delete it. | You can't delete a configuration in Activating. Resolve the activation issue first, and then delete the configuration. If the configuration stays stuck, open a support case. |