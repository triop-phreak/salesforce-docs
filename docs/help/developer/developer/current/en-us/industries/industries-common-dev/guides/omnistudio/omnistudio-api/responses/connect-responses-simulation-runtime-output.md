---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04f8034022574c6245db47daec1c5413147b47b1185c7b0585f704a59a5452d1
title: Simulation Runtime Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-simulation-runtime-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-runtime-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efc6b83ba5c270fe33f7ac11879b0af1615500ac6beebad293d93d6cc9191635
products:
  - Industry Solutions
---

# Simulation Runtime Output

Output representation of the results of an expression set from the simulation.

| Property Name        | Type                   | Description                                                                                        | Filter Group and Version | Available Version |
| -------------------- | ---------------------- | -------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `aggregationResults` | Map\<String, String>   | Aggregation results of the expression set from the simulation when the step type is `Aggregation`. | Small, 54.0              | 54.0              |
| `calculationResults` | Map\<String, String>[] | Calculation results of the expression set from the simulation when the step type is `Calculation`. | Small, 54.0              | 54.0              |
