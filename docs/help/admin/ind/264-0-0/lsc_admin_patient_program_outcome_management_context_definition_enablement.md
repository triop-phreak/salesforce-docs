---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3b5fbf1e32974b381348d333fc322c1842cb51c31a2c1860ca7d47db69bfad7
title: Context Definition Understanding and Enablement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_patient_program_outcome_management_context_definition_enablement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_patient_program_outcome_management_context_definition_enablement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81b389900a57067c352d7f4295957df128ad2d2c6d0a49b62eae29d86689aafa
description: Patient Program Outcome Management uses Einstein generative AI to generate patient and program outcome summaries. These summaries are generated using a screen flow, which in turn uses context service to fetch the data. Before context service performs its magic, you must turn on context definition.
products:
  - Life Sciences
release: "264"
---
# Context Definition Understanding and Enablement

Patient Program Outcome Management uses Einstein generative AI to generate patient and program outcome summaries. These summaries are generated using a screen flow, which in turn uses context service to fetch the data. Before context service performs its magic, you must turn on context definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud, and Einstein GPT Platform and Einstein GPT Prompt Builder Add-On licenses</td></tr></tbody></table>

Patient Program Outcome Management comes with two predefined context definitions, CareProgramOutcomeSummary and PatientOutcomeSummary, that enable the efficient retrieval and consumption of data in program and patient outcome summary.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important You can’t edit or remove the CareProgramOutcomeSummary and PatientOutcomeSummary context definitions. If you want to change anything, first clone it, and then make the changes.

Each context definition has two mappings, CareProgramSummaryMapping, and OutcomeSummaryMapping. These two mappings are created to fetch data for indicator results at the care program and outcomes levels.

## CareProgramOutcomeSummary

The CareProgramOutcomeSummary context definition hydrates data for program outcome summary generation. The nodes and attributes in this structure are mapped to the Indicator Assignment, Indicator Performance Period, Indicator Result, and Outcome Activity objects.

## PatientOutcomeSummary

The PatientOutcomeSummary context definition hydrates data for patient outcome summary generation. The nodes and attributes in this structure are mapped to the Indicator Assignment, Indicator Performance Period, Indicator Result, Party Indicator Result, and Outcome Activity objects.

## Turn On Context Service

See [Turn On Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help_: Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5&language=en_US)