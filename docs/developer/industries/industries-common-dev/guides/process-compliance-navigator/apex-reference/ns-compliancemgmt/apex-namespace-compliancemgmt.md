---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f0c878ac64b3aa893ea7a7a5efdea6df1cc444040fbeb8ae338621577ba52c9
title: ComplianceMgmt Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-compliancemgmt/apex-namespace-compliancemgmt.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-namespace-compliancemgmt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9a109bbda42bbc7c18a1495f3ca8fcab48c20bbbf54066215d9472c343b38df
products:
  - Industry Solutions
---

# ComplianceMgmt Namespace

The `ComplianceMgmt` namespace provides classes and methods to implement rule processors for compliance control.

The `ComplianceMgmt` namespace includes these classes.

- **[ComplianceEvaluation Interface](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/complianceevaluation/apex-interface-compliancemgmt-complianceevaluation.md#complianceevaluation-interface)**

  Contains a method to evaluate compliance control. Add logic to compute compliance in the evaluate(var1) method by using the data from ControlEvaluationInput class.

- **[ControlEvaluationInput Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/controlevaluationinput/apex-class-compliancemgmt-controlevaluationinput.md#controlevaluationinput-class)**

  Represents the input object used by the ComplianceEvaluation interface's evaluate method. It contains a map of ControlInput class that stores the business context value required to evaluate compliance.

- **[ControlInput Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/controlinput/apex-class-compliancemgmt-controlinput.md#controlinput-class)**

  Represents a control input that's used in the evaluation of compliance. It includes two main properties: parameterName and parameterType.

- **[ControlInputType Enum](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/controlinputtype/apex-enum-compliancemgmt-controlinputtype.md)**

  The type of the control input parameter that’s business context.

- **[ComplianceEvaluationResponse Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/complianceevaluationresponse/apex-class-compliancemgmt-complianceevaluationresponse.md#complianceevaluationresponse-class)**

  Represents the compliance evaluation response from a control evaluation. It's the output of the ComplianceEvaluation interface's evaluate method and includes two properties—evaluationResult and complianceControlLog.

- **[EvaluationResult Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/evaluationresult/apex-class-compliancemgmt-evaluationresult.md#evaluationresult-class)**

  Represents the object that contains the details of the compliance evaluation result. It contains three properties—isCompliant, complianceMessage, and complianceLogMessage.

- **[ComplianceControlLog Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/compliancecontrollog/apex-class-compliancemgmt-compliancecontrollog.md#compliancecontrollog-class)**

  Represents a map of business context and evidence that's logged to evaluate compliance for the control.
