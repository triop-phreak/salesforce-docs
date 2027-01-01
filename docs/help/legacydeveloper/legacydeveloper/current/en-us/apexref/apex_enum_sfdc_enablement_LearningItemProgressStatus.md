---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d76286098f0687e6eb9eff2729885bf436fd40a18d572f2fb306b8038d69baef
title: LearningItemProgressStatus Enum
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_enum_sfdc_enablement_LearningItemProgressStatus.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_sfdc_enablement_LearningItemProgressStatus.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d6f3e1047321f4afa0b877efbfde17638fc7429d43ceedf1dd4e21cc7b1186c
description: Represents the status of a user’s progress for a learning item in an Enablement program.
---
# LearningItemProgressStatus Enum

Represents the status of a user’s progress for a learning item in an Enablement program.

## Usage

To set the progress status in the [sfdc\_enablement.LearningEvaluationResult](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_sfdc_enablement_LearningEvaluationResult.htm#apex_class_sfdc_enablement_LearningEvaluationResult "Represents a user’s progress and progress status of a custom exercise in an Enablement program.") class, use this enum.

## Enum Values

The following are the values for the sfdc\_enablement.LearningItemProgressStatus enum.

| Value | Description |
| --- | --- |
| NotStarted | The user hasn't started the custom exercise. |
| InProgress | The user's custom exercise is in progress. |
| Completed | The user completed the custom exercise. |