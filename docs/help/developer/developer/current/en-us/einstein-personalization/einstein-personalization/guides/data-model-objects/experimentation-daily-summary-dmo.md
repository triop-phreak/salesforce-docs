---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dee7c23dfdfca6da937ed1b45b3a73b5dc735719ee2897f103b823181f4705c8
title: Experimentation Daily Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/data-model-objects/experimentation-daily-summary-dmo.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/experimentation-daily-summary-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39a1d984f4d06635d4b9c6326b3954fd91f2af624cddb67ab4431519a0f8e03e
products:
  - Salesforce Personalization
---
# Experimentation Daily Summary DMO

The Experimentation Daily Summary DMO captures the daily summary of personalization experiments.

## Object API Name

`ssot__AbnExperimentationDailySummary__dlm`

## Primary Key

Abn Experimentation Daily Summary Id (`Id__c`)

## All Fields

| Field Name                  | Field API Name                    | Description                                                                                           | Data Type |
| :-------------------------- | :-------------------------------- | :---------------------------------------------------------------------------------------------------- | :-------- |
| Experiment                  | `AbnExperimentId__c`              | The identifier for the experiment.                                                                    | text      |
| Experiment Cohort           | `AbnExperimentCohortId__c`        | The identifier for the cohort that's assigned to the experiment.                                      | text      |
| Metric Name                 | `MetricName__c`                   | The name of the engagement signal metric that the experiment measures.                                | text      |
| Metric Id                   | `MetricId__c`                     | The identifier for the engagement signal metric that the experiment measures.                         | text      |
| Metric Type                 | `ExperimentSummaryMetricType__c`  | The type of sngagement signal metric that the experiment measures.                                    | text      |
| Is Primary                  | `IsPrimary__c`                    | Indicates if the metric is a primary metric, which is used to determine the winner of the experiment. | boolean   |
| For Date                    | `ForDate__c`                      | The date when the summary was created.                                                                | date      |
| Last Updated Date Time      | `LastUpdatedDateTime__c`          | The date and time when the daily summary was last updated.                                            | dateTime  |
| Assigned Participants Count | `AssignedParticipantsCount__c`    | The number of participants assigned to the cohort on the day the daily summary was created.           | number    |
| Metric Value                | `MetricValueNumber__c`            | The metric value measured as part of the experiment.                                                  | number    |
| Signal Numerator Value      | `SignalNumeratorValueNumber__c`   | The numerator of `MetricValueNumber` if `ExperimentSummaryMetricType` is either RATE or AVG.          | number    |
| Signal Denominator Value    | `SignalDenominatorValueNumber__c` | The denominator of `MetricValueNumber` if `ExperimentSummaryMetricType` is either RATE or AVG.        | number    |
