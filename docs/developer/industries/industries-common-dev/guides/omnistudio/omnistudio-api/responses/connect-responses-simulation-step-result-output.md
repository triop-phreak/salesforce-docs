---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43df8db001ea4e741ef8319af68080849edb7f8ccce5b19b36e41b974474bcf9
title: Simulation Step Result Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-simulation-step-result-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-step-result-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9b8f8cf7a19746f223e5d42d541d45d7fed717961ce27f2dc649d510afe329f
products:
  - Industry Solutions
---

# Simulation Step Result Output

Output representation of the simulation results of a step.

| Property Name           | Type                                                                                                                | Description                                                                   | Filter Group and Version | Available Version |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `additionalInfo`        | [Simulation Step Additional Info Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-step-additional-info-output.md)               | Additional information if the step type is decision matrix or sub expression. | Small, 53.0              | 53.0              |
| `explainabilityMessage` | [Simulation Step Explainability Message Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-step-explainability-message-output.md) | Decision explanation message for a step.                                      | Small, 56.0              | 56.0              |
| `isDefaulted`           | Boolean                                                                                                             | Indicates whether the step has default values (`true`) or not (`false`).      | Small, 57.0              | 57.0              |
| `stepErrors`            | Map\<String, String>                                                                                                | Errors occurred in a step.                                                    | Small, 54.0              | 54.0              |
| `stepInputs`            | [Simulation Variable Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-variable-output.md)[]                                     | Input variables of a step.                                                    | Small, 53.0              | 53.0              |
| `stepResults`           | [Simulation Variable Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-variable-output.md)[]                                     | Output variables of a step.                                                   | Small, 53.0              | 53.0              |
