---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a09dad013ab5ca16ef86745d73f592124e4e660f8a8cf2cb8db2feb3d53e7f01
title: Manual Inputs Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-manualinputs/tpm-manualinputs.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-manualinputs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a11869f20e055ed0b00cb374bcdc3d4e44c325b6b9547fb2ce46a028ed3e0908
products:
  - Consumer Goods
---

# Manual Inputs Class

This APEX class provides programmatic access to the TPM Promotion Manual Inputs for Calculation Overrides. This class is used also for Scenario Manual Inputs on Promotion.

**note:** You can override the manual fields only after creating an instance of this class.

## Namespace

`cgcloud`

-   **[TPM_ManualInputs Methods](#tpm_manualinputs-methods)**  


## TPM_ManualInputs Methods

The following are methods for `TPM_ManualInputs`.

-   **[global ManualCalculationInput](#global-manualcalculationinput)**  


    Adds a new Manual Input entry to the instance.

-   **[global List](#global-list)**  


    Returns the list of all Manual Inputs in the current instance.

-   **[global void removeManualInput](#global-void-removemanualinput)**  


    Removes the passed in manual input from the instance. If the manual input is not contained in the instance, nothing is removed.

-   **[global Object toGenericObject](#global-object-togenericobject)**  


    Serializes the manual inputs information to a generic Object instance. Useful for using the information in Remote calls.

-   **[global String toJSON](#global-string-tojson)**  


    Serializes the manual inputs information for storage.

-   **[global TPM_ManualInputs](#global-tpm_manualinputs)**  


    Creates an empty structure with no manual inputs.

-   **[global TPM_ManualInputs load](#global-tpm_manualinputs-load)**  


    Deserializes the received manual inputs from the input generic object. The current instance will be cleared and the manual inputs represented by the input will be loaded.

-   **[global TPM_ManualInputs load](#global-tpm_manualinputs-load)**  


    Deserializes the received manual inputs from the input payload. The current instance will be cleared and the manual inputs represented by the payload will be loaded.

-   **[global void clear](#global-void-clear)**  


    Deletes all manual inputs from the instance. Similar state as creating a new instance.

-   **[global List\<ManualCalculationInput.ManualInput\> getManualInputs](#global-listmanualcalculationinputmanualinput-getmanualinputs)**  


    Returns a list of all manual inputs in the current instance.

-   **[global ManualCalculationInput.ManualInput addManualInput](#global-manualcalculationinputmanualinput-addmanualinput)**  


    Adds a new manual input entry to the instance.


### global ManualCalculationInput

Adds a new Manual Input entry to the instance.

#### API Version

55

#### Signature

`global ManualCalculationInput.ManualInput addManualInput(ManualCalculationInput.ManualInput mi)`

### global List

Returns the list of all Manual Inputs in the current instance.

#### API Version

55

#### Signature

`global List<ManualCalculationInput.ManualInput> getManualInputs()`

### global void removeManualInput

Removes the passed in manual input from the instance. If the manual input is not contained in the instance, nothing is removed.

#### API Version

55

#### Signature

`global void removeManualInput(ManualCalculationInput.ManualInput mi)`

### global Object toGenericObject

Serializes the manual inputs information to a generic Object instance. Useful for using the information in Remote calls.

#### API Version

55

#### Signature

`global Object toGenericObject()`

### global String toJSON

Serializes the manual inputs information for storage.

#### API Version

55

#### Signature

`global String toJSON()`

### global TPM_ManualInputs

Creates an empty structure with no manual inputs.

#### API Version

55

#### Signature

`global TPM_ManualInputs()`

### global TPM_ManualInputs load

Deserializes the received manual inputs from the input generic object. The current instance will be cleared and the manual inputs represented by the input will be loaded.

#### API Version

55

#### Signature

`global TPM_ManualInputs load(Object data)`

### global TPM_ManualInputs load

Deserializes the received manual inputs from the input payload. The current instance will be cleared and the manual inputs represented by the payload will be loaded.

#### API Version

55

#### Signature

`global TPM_ManualInputs load(String payload)`

### global void clear

Deletes all manual inputs from the instance. Similar state as creating a new instance.

#### API Version

55

#### Signature

`global void clear()`

### global List\<ManualCalculationInput.ManualInput> getManualInputs

Returns a list of all manual inputs in the current instance.

#### API Version

55.0

#### Signature

`global List<ManualCalculationInput.ManualInput> getManualInputs()`

### global ManualCalculationInput.ManualInput addManualInput

Adds a new manual input entry to the instance.

#### API Version

55.0

#### Signature

`global ManualCalculationInput.ManualInput addManualInput(ManualCalculationInput.ManualInput mi)`

