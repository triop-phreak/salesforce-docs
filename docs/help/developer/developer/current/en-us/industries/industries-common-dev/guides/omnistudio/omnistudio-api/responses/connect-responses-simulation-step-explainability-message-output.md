---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8811c9e4c470116b87c865a6463a1e7dfac861fc295592f1dc57166bcf40b40
title: Simulation Step Explainability Message Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-simulation-step-explainability-message-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-step-explainability-message-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52f7b7cf0525640c2063d8c57a269c934db425b64b167f3b7c994a328d4c81ec
products:
  - Industry Solutions
---

# Simulation Step Explainability Message Output

Output representation of a decision explanation message for a step from the simulation.

| Property Name                   | Type    | Description                                                                                                                                                                                                   | Filter Group and Version | Available Version |
| ------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `contextTag​Messages`           | String  | Explainability messages of the step when context tags are used in the step.                                                                                                                                   | Small, 60.0              | 60.0              |
| `message`                       | String  | Decision explanation message of the step.                                                                                                                                                                     | Small, 56.0              | 56.0              |
| `showCondition​Details`         | Boolean | For the `Condition` step type, this property indicates whether the decision explanation includes the condition's details (`true`) or not (`false`). The default value for this field is `false`.              | Small, 56.0              | 56.0              |
| `showOnly​ExecutedPath​Message` | Boolean | For the `Branch` step type, this property indicates whether the decision explanation includes information about the executed path only (`true`) or not (`false`). The default value for this field is `true`. | Small, 56.0              | 56.0              |
| `template​Id`                   | String  | Decision explainer template ID of the step.                                                                                                                                                                   | Small, 56.0              | 56.0              |
