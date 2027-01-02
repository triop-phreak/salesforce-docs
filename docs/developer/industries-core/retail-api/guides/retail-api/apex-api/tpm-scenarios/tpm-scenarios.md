---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89c4f1027079cee13f7306b8cea728ea282f6af7b826c058df8c36db84b440c0
title: Scenarios Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-scenarios/tpm-scenarios.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-scenarios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ff76720bb18c5ecbe4eef1d801174f88820beb2b48b666287c6da9783fc7a52
products:
  - Consumer Goods
---

# Scenarios Class

This APEX class provides programmatic access to the TPM Promotion Scenario information used in the Promotion. Scenarios define selectable sets of Promotion Level Manual Inputs overrides to simulate different combinations of active/inactive tactics and KPI overrides in a TPM Promotion. A TPM_Scenarios structure can contain up to five scenarios information.

## Namespace


```nolang
cgcloud
```

-   **[TPM_Scenarios Methods](#tpm_scenarios-methods)**  


## TPM_Scenarios Methods

The following are methods for `TPM_Scenarios`.

-   **[global ScenarioParameter addScenarioParameter](#global-scenarioparameter-addscenarioparameter)**  


    Index must be an scenario index between 1 and 5 (included) Adds a parameter to the scenario parameters of the selected scenario. The required attributes are the scenario index, the KPI Name to set (must be a Scenario KPI defined on the Promotion Template), the numeric value of the KPI and if the parameter is already applied (If applied, UI will not re-apply the value when loading the scenario information. If not applied, when loading the scenario, UI will apply the value of the parameter to the total of the KPI) .

-   **[global List\<ScenarioParameter\> getScenarioParameters](#global-listscenarioparameter-getscenarioparameters)**  


    Index must be an scenario index between 1 and 5 (included) Returns all the scenario parameters for the selected scenario.

-   **[global Map\<String, Object\> toGenericObject](#global-mapstring-object-togenericobject)**  


    Serializes the scenarios information into a generic object. Useful for usage on remote calls.

-   **[global Object toGenericObjectParameters](#global-object-togenericobjectparameters)**  


    Index must be an scenario index between 1 and 5 (included) Serializes the parameters information for the selected scenario into a generic object. Useful for usage on remote calls.

-   **[global Object toGenericObjectManualInputs](#global-object-togenericobjectmanualinputs)**  


    Index must be an scenario index between 1 and 5 (included) Serializes the manual inputs information for the selected scenario into a generic object. Useful for usage on remote calls.

-   **[global TPM_Scenarios load](#global-tpm_scenarios-load)**  


    Loads the serialized scenarios information into the current instance. The current instance will be cleared and the scenarios represented by the payload will be loaded.

-   **[global String toJSONParameters](#global-string-tojsonparameters)**  


    Index must be an scenario index between 1 and 5 (included) Serializes the parameters information for the selected scenario into a String used for storage.

-   **[global String toJSON](#global-string-tojson)**  


    Serializes the scenarios information into a Sstring used for storage.

-   **[global String toJSONManualInputs](#global-string-tojsonmanualinputs)**  


    Index must be an scenario index between 1 and 5 (included) Serializes the manual inputs information for the selected scenario into a String used for storage.

-   **[global TPM_Scenarios](#global-tpm_scenarios)**  


    Creates an empty scenario sctructure.

-   **[global TPM_Scenarios load](#global-tpm_scenarios-load)**  


    Loads the scenarios information from the parameter generic object. The current instance will be cleared and the scenarios represented by the payload will be loaded.

-   **[global TPM_Scenarios setScenarioManualInputs](#global-tpm_scenarios-setscenariomanualinputs)**  


    Index must be an scenario index between 1 and 5 (included) Sets the parameter manual inputs as manual inputs for the selected scenario.

-   **[global TPM_ManualInputs getScenarioManualInputs](#global-tpm_manualinputs-getscenariomanualinputs)**  


    Index must be an scenario index between 1 and 5 (included) Returns the manual inputs for the selected scenario.

-   **[global void clear](#global-void-clear)**  


    Removes all information for the five possible scenarios.

-   **[global void removeScenarioParameter](#global-void-removescenarioparameter)**  


    Index must be an scenario index between 1 and 5 (included) Removes the passed in scenario parameter from the parameters of the selected scenario. If the ScenarioParameter is not part of the scenario, nothing is removed.


### global ScenarioParameter addScenarioParameter

Index must be an scenario index between 1 and 5 (included) Adds a parameter to the scenario parameters of the selected scenario. The required attributes are the scenario index, the KPI Name to set (must be a Scenario KPI defined on the Promotion Template), the numeric value of the KPI and if the parameter is already applied (If applied, UI will not re-apply the value when loading the scenario information. If not applied, when loading the scenario, UI will apply the value of the parameter to the total of the KPI) .

#### API Version

55

#### Signature

`global ScenarioParameter addScenarioParameter(Integer scenarioIdx, String kpiName, Decimal value, Boolean applied)`

### global List\<ScenarioParameter> getScenarioParameters

Index must be an scenario index between 1 and 5 (included) Returns all the scenario parameters for the selected scenario.

#### API Version

55

#### Signature

`global List<ScenarioParameter> getScenarioParameters(Integer scenarioIdx)`

### global Map\<String, Object> toGenericObject

Serializes the scenarios information into a generic object. Useful for usage on remote calls.

#### API Version

55

#### Signature

`global Map<String, Object> toGenericObject()`

### global Object toGenericObjectParameters

Index must be an scenario index between 1 and 5 (included) Serializes the parameters information for the selected scenario into a generic object. Useful for usage on remote calls.

#### API Version

55

#### Signature

`global Object toGenericObjectParameters(Integer idx)`

### global Object toGenericObjectManualInputs

Index must be an scenario index between 1 and 5 (included) Serializes the manual inputs information for the selected scenario into a generic object. Useful for usage on remote calls.

#### API Version

55

#### Signature

`global Object toGenericObjectManualInputs(Integer idx)`

### global TPM_Scenarios load

Loads the serialized scenarios information into the current instance. The current instance will be cleared and the scenarios represented by the payload will be loaded.

#### API Version

55

#### Signature

`global TPM_Scenarios load(String payload)`

### global String toJSONParameters

Index must be an scenario index between 1 and 5 (included) Serializes the parameters information for the selected scenario into a String used for storage.

#### API Version

55

#### Signature

`global String toJSONParameters(Integer idx)`

### global String toJSON

Serializes the scenarios information into a Sstring used for storage.

#### API Version

55

#### Signature

`global String toJSON()`

### global String toJSONManualInputs

Index must be an scenario index between 1 and 5 (included) Serializes the manual inputs information for the selected scenario into a String used for storage.

#### API Version

55

#### Signature

`global String toJSONManualInputs(Integer idx)`

### global TPM_Scenarios

Creates an empty scenario sctructure.

#### API Version

55

#### Signature

`global TPM_Scenarios()`

### global TPM_Scenarios load

Loads the scenarios information from the parameter generic object. The current instance will be cleared and the scenarios represented by the payload will be loaded.

#### API Version

55

#### Signature

`global TPM_Scenarios load(Object data)`

### global TPM_Scenarios setScenarioManualInputs

Index must be an scenario index between 1 and 5 (included) Sets the parameter manual inputs as manual inputs for the selected scenario.

#### API Version

55

#### Signature

`global TPM_Scenarios setScenarioManualInputs(Integer scenarioIdx, TPM_ManualInputs manualInputs)`

### global TPM_ManualInputs getScenarioManualInputs

Index must be an scenario index between 1 and 5 (included) Returns the manual inputs for the selected scenario.

#### API Version

55

#### Signature

`global TPM_ManualInputs getScenarioManualInputs(Integer scenarioIdx)`

### global void clear

Removes all information for the five possible scenarios.

#### API Version

55

#### Signature

`global void clear()`

### global void removeScenarioParameter

Index must be an scenario index between 1 and 5 (included) Removes the passed in scenario parameter from the parameters of the selected scenario. If the ScenarioParameter is not part of the scenario, nothing is removed.

#### API Version

55

#### Signature

`global void removeScenarioParameter(Integer scenarioIdx, ScenarioParameter param)`

