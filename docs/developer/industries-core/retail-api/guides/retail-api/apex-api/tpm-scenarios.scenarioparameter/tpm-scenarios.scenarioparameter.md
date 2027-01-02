---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8aa3695d5608f44aa0ffb106f9a7bdb4e4e0495dc0fcc29c0f54ba3b5dd89429
title: Scenarios.ScenarioParameter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-scenarios.scenarioparameter/tpm-scenarios.scenarioparameter.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-scenarios.scenarioparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4f3e1d9237c6be7ab50fd8b9c09ea76c26beeae00514609c8f5b8d6b781bdae
products:
  - Consumer Goods
---

# Scenarios.ScenarioParameter Class

This APEX class provides programmatic access to a single scenario parameter information contained in a TPM_Scenarios instance.

## Namespace


```nolang
cgcloud
```

-   **[TPM_Scenarios Methods](#tpm_scenarios-methods)**  


## TPM_Scenarios Methods

The following are methods for `TPM_Scenarios.ScenarioParameter`.

-   **[global Boolean isApplied](#global-boolean-isapplied)**  


    Returns the scenario parameter applied flag. If applied, UI will not re-apply the value when loading the scenario information. If not applied, when loading the scenario, UI will apply the value of the parameter to the total of the KPI) .

-   **[global Decimal getValue](#global-decimal-getvalue)**  


    Returns the KPI Value of the Scenario Parameter.

-   **[global ScenarioParameter setKPIName](#global-scenarioparameter-setkpiname)**  


    Sets the scenario parameter KPI Name.

-   **[global ScenarioParameter setApplied](#global-scenarioparameter-setapplied)**  


    Sets the scenario parameter applied flag. If applied, UI will not re-apply the value when loading the scenario information. If not applied, when loading the scenario, UI will apply the value of the parameter to the total of the KPI) .

-   **[global ScenarioParameter setValue](#global-scenarioparameter-setvalue)**  


    Sets the scenario parameter KPI value.

-   **[global String getKPIName](#global-string-getkpiname)**  


    Returns the KPI Name of the Scenario Parameter.


### global Boolean isApplied

Returns the scenario parameter applied flag. If applied, UI will not re-apply the value when loading the scenario information. If not applied, when loading the scenario, UI will apply the value of the parameter to the total of the KPI) .

#### API Version

55

#### Signature

`global Boolean isApplied()`

### global Decimal getValue

Returns the KPI Value of the Scenario Parameter.

#### API Version

55

#### Signature

`global Decimal getValue()`

### global ScenarioParameter setKPIName

Sets the scenario parameter KPI Name.

#### API Version

55

#### Signature

`global ScenarioParameter setKPIName(String kpi)`

### global ScenarioParameter setApplied

Sets the scenario parameter applied flag. If applied, UI will not re-apply the value when loading the scenario information. If not applied, when loading the scenario, UI will apply the value of the parameter to the total of the KPI) .

#### API Version

55

#### Signature

`global ScenarioParameter setApplied(Boolean applied)`

### global ScenarioParameter setValue

Sets the scenario parameter KPI value.

#### API Version

55

#### Signature

`global ScenarioParameter setValue(Decimal value)`

### global String getKPIName

Returns the KPI Name of the Scenario Parameter.

#### API Version

55

#### Signature

`global String getKPIName()`

