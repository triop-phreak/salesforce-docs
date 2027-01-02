---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50159e88449a63921cef2ddcce314edaf847dc0ee0f97ca2e44e0a8f4f1753db
title: EvaluationResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-compliancemgmt/evaluationresult/apex-class-compliancemgmt-evaluationresult.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-compliancemgmt-evaluationresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 147fbdccf4be4aa9ad0c14780dd6fdd1a62bf4215816526b0e2fb97a42ed39ac
products:
  - Industry Solutions
---

# EvaluationResult Class

Represents the object that contains the details of the compliance evaluation result. It contains three properties—isCompliant, complianceMessage, and complianceLogMessage.

## Namespace

[ComplianceMgmt](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-compliancemgmt.md)

## Example



```apex
@VisibleApiVersion(minApiVersion='256')
global class EvaluationResult {
   Boolean isCompliant; // Indicates whether the evaluation was compliant (true) or not (false).
   String complianceMessage; // Message associated to compliance evaluation.
   String complianceLogMessage; // Message associated to compliance evaluation
                                // that's logged for compliance audits.

   global EvaluationResult(Boolean isCompliant, String complianceMessage, String complianceLogMessage) {
       this.isCompliant = isCompliant;
       this.complianceMessage = complianceMessage;
       this.complianceLogMessage = complianceLogMessage;
   }

   global Boolean getIsCompliant() {
       return this.isCompliant;
   }

   global String getComplianceMessage() {
       return this.complianceMessage;
   }

   global String getComplianceLogMessage() {
       return this.complianceLogMessage;
   }
}

```

- **[EvaluationResult Constructors](#evaluationresult-constructors)**

  Learn more about the constructors available with the `EvaluationResult` class.

- **[EvaluationResult Methods](#evaluationresult-methods)**

  Learn more about the methods available with the `EvaluationResult` class.

## EvaluationResult Constructors

Learn more about the constructors available with the `EvaluationResult` class.

The `EvaluationResult` class includes this constructor.

- **[EvaluationResult(isCompliant, complianceMessage, complianceMessageLog)](#evaluationresultiscompliant-compliancemessage-compliancemessagelog)**

  Initializes an `EvaluationResult` object.

### `EvaluationResult(isCompliant, complianceMessage, complianceMessageLog)`

Initializes an `EvaluationResult` object.

#### Signature

`public EvaluationResult(Boolean isCompliant, String complianceMessage, String complianceMessageLog)`


#### Parameters

- _isCompliant_

  - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

    Indicates whether the compliance evaluated to `true` or `false`.

- _complianceMessage_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Message associated with the completed evaluation. Maximum length supported for compliance message is 1024 characters.

- _complianceMessageLog_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Message stored in compliance logs for the evaluation done. Maximum length supported for compliance message log is 1024 characters.

## EvaluationResult Methods

Learn more about the methods available with the `EvaluationResult` class.

The `EvaluationResult` class includes these methods.

- **[getComplianceMessage()](#getcompliancemessage)**

  Gets the message associated with the completed compliance.

- **[getComplianceMessageLog()](#getcompliancemessagelog)**

  Gets the message stored in the log for the compliance evaluation done.

- **[getIsCompliant()](#getiscompliant)**

  Gets the status of compliance for a control input.

### `getComplianceMessage()`

Gets the message associated with the completed compliance.

#### Signature

`public String getComplianceMessage()`


#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `getComplianceMessageLog()`

Gets the message stored in the log for the compliance evaluation done.

#### Signature

`public String getComplianceMessageLog()`


#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `getIsCompliant()`

Gets the status of compliance for a control input.

#### Signature

`public Boolean getIsCompliant()`


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)
