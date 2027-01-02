---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7eef09d3edee1c3eb148bef60cce24b81c1a1897d2c810fe366f43d7c9da709
title: ControlEvaluationInput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-compliancemgmt/controlevaluationinput/apex-class-compliancemgmt-controlevaluationinput.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-compliancemgmt-controlevaluationinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8620112112fbb205a852b71005521047788ffe2a11da64147583c22f139595c0
products:
  - Industry Solutions
---

# ControlEvaluationInput Class

Represents the input object used by the ComplianceEvaluation interface's evaluate method. It contains a map of ControlInput class that stores the business context value required to evaluate compliance.

## Namespace

[ComplianceMgmt](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-compliancemgmt.md)

## Example



```apex
@VisibleApiVersion(minApiVersion='256')
global class ControlEvaluationInput {
    Map<ControlInput, String> controlInputMap; // Map of ControlInput class and value (business context) that is needed for evaluating compliance

    global ControlEvaluationInput() {
        this.controlInputMapRecordIdType = new Map<ControlInput, String>();
    }

    global void setControlInputValue(ControlInput controlInput, String value) {
       this.controlInputMapRecordIdType.put(controlInput, value);
    }

    global String getControlInputValue(ControlInput controlInput) {
       return this.controlInputMapRecordIdType.get(controlInput);
    }
}

```

- **[ControlEvaluationInput Methods](#controlevaluationinput-methods)**

  Learn more about the methods available with the `ComplianceEvaluationInput` class.

## ControlEvaluationInput Methods

Learn more about the methods available with the `ComplianceEvaluationInput` class.

The `ControlEvaluationInput` class includes these methods.

- **[getControlInputValue(controlInput)](#getcontrolinputvaluecontrolinput)**

  Gets the value associated with the `ControlInput` class.

- **[setControlInputValue(controlInput, value)](#setcontrolinputvaluecontrolinput-value)**

  Sets the values for `ControlInputValue` object, such as parameterName and parameterType.

### `getControlInputValue(controlInput)`

Gets the value associated with the `ControlInput` class.

#### Signature

`public String getControlInputValue(ComplianceMgmt.ControlInput controlInput)`


#### Parameters

- _controlInput_

  - : Type: [ComplianceMgmt.ControlInput](https://developer.salesforce.com/docs/industries/industries-common-dev/controlinput/apex-class-compliancemgmt-controlinput.md#controlinput-class)

    The `ControlInput` class object you must get the value for.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `setControlInputValue(controlInput, value)`

Sets the values for `ControlInputValue` object, such as parameterName and parameterType.

#### Signature

`public void setControlInputValue(ComplianceMgmt.ControlInput controlInput, String value)`


#### Parameters

- _controlInput_

  - : Type: [ComplianceMgmt.ControlInput](https://developer.salesforce.com/docs/industries/industries-common-dev/controlinput/apex-class-compliancemgmt-controlinput.md#controlinput-class)

    Input details of the `ControlInput` class object.

- _value_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Value of the control input.

#### Return Value

Type: void
