---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 401d00605239e525d2ee7e5179202d69632cd6dade9cd5a374c2bdab3c16f4e4
title: PreferenceCenterApexHandler Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-pref-center/preferencecenterapexhandler/apex-interface-pref-center-preferencecenterapexhandler.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-pref-center-preferencecenterapexhandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd0876387c5d92ed4dd0e56092014c966c80a333a49d2715d4686c204c1c8b39
products:
  - Salesforce Platform
---

# PreferenceCenterApexHandler Interface

Pass data between your organization and a form in Preference Manager.

## Namespace

[Pref_center](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-pref-center.md)

-   **[PreferenceCenterApexHandler Methods](#preferencecenterapexhandler-methods)**  


## PreferenceCenterApexHandler Methods

The following are methods for `PreferenceCenterApexHandler`.

-   **[load(loadParams, formData, validationResult)](#loadloadparams-formdata-validationresult)**  


    Retrieve the record IDs and initial values from a preference form before it is edited and submitted.

-   **[submit(loadParams, formData, validationResult)](#submitloadparams-formdata-validationresult)**  


    Updates the changed values of fields when the preference form is submitted.


### `load(loadParams, formData, validationResult)`

Retrieve the record IDs and initial values from a preference form before it is edited and submitted.

#### Signature

`public pref_center.LoadFormData load(pref_center.LoadParameters loadParams, pref_center.LoadFormData formData, pref_center.ValidationResult validationResult)`



#### Parameters

-   **_loadParams_**: Type: [pref_center.LoadParameters](https://developer.salesforce.com/docs/platform/apex-ref/references/loadparameters/apex-class-pref-center-loadparameters.md#loadparameters-class) Retrieve the tokenized record ID.
-   **_formData_**: Type: [pref_center.LoadFormData](https://developer.salesforce.com/docs/platform/apex-ref/references/loadformdata/apex-class-pref-center-loadformdata.md#loadformdata-class) Set the initial values of fields in a form before they are edited.
-   **_validationResult_**: Type: [pref_center.ValidationResult](https://developer.salesforce.com/docs/platform/apex-ref/references/validationresult/apex-class-pref-center-validationresult.md#validationresult-class) Reserved for future use.

#### Return Value

Type: [pref_center.LoadFormData](https://developer.salesforce.com/docs/platform/apex-ref/references/loadformdata/apex-class-pref-center-loadformdata.md#loadformdata-class)

### `submit(loadParams, formData, validationResult)`

Updates the changed values of fields when the preference form is submitted.

#### Signature

`public void submit(pref_center.SubmitParameters submitParams, pref_center.SubmitFormData formData, pref_center.ValidationResult validationResult)`



#### Parameters

-   **_submitParams_**: Type: [pref_center.SubmitParameters](https://developer.salesforce.com/docs/platform/apex-ref/references/submitparameters/apex-class-pref-center-submitparameters.md#submitparameters-class) Retrieve the tokenized record Id.
-   **_formData_**: Type: [pref_center.SubmitFormData](https://developer.salesforce.com/docs/platform/apex-ref/references/submitformdata/apex-class-pref-center-submitformdata.md#submitformdata-class) Retrieve the values of fields in a submitted form.
-   **_validationResult_**: Type: [pref_center.ValidationResult](https://developer.salesforce.com/docs/platform/apex-ref/references/validationresult/apex-class-pref-center-validationresult.md#validationresult-class) Reserved for future use.

#### Return Value

Type: void

