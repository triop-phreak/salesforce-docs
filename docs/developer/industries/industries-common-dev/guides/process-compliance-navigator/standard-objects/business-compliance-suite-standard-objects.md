---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8583cad04740c8c9ef5f42ffb69f19722ad4c67b801bb2874d9eb44130fdcbd3
title: Process Compliance Navigator Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/business-compliance-suite-standard-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/business-compliance-suite-standard-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56c83bbdc73600eed88fb2c119ce95842dacd77ac83609fe3c07c698284665d4
products:
  - Industry Solutions
---

# Process Compliance Navigator Standard Objects

Use these standard objects to manage compliance.

- **[AssetCmplControlVersion](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-assetcmplcontrolversion.md)**

  Represents an association between an Asset and a Compliance Control Version. This object is available in API version 66.0 and later.

- **[AssetCmplPolicyClVer](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-assetcmplpolicyclver.md)**

  Represents an association between an Asset and a Compliance Policy Clause Version. This object is available in API version 66.0 and later.

- **[AssetRegClauseVersion](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-assetregclauseversion.md)**

  "Represents an association between an Asset and a Regulation Clause Version. " This object is available in API version 66.0 and later.

- **[BusinessOperationsProcess](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-businessoperationsprocess.md)**

  Represents the details of the business process in the organization. This object is available in API version 65.0 and later.

- **[BusOperProcCmplPlcyClVer](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-busoperproccmplplcyclver.md)**

  Represents a junction between the Business Operations Process and Compliance Policy Clause Version objects. This object is available in API version 65.0 and later.

- **[BusOperProcControlVer](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-busoperproccontrolver.md)**

  Represents a junction between a Business Operations Process and a Control Version. This object is available in API version 65.0 and later.

- **[BusOperProcParticipant](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-busoperprocparticipant.md)**

  Represents a Compliant Data Sharing participant user or group with whom a business operations process is shared. This object is available in API version 66.0 and later.

- **[BusOperProcRegClVer](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-busoperprocregclver.md)**

  Represents a junction between a Business Operations Process and a Regulation Clause Version. This object is available in API version 65.0 and later.

- **[CmplControlParticipant](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplcontrolparticipant.md)**

  Represents a Compliant Data Sharing participant user or group with whom a compliance control is shared. This object is available in API version 66.0 and later.

- **[CmplControlVersionTest](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplcontrolversiontest.md)**

  Represents the association between a Compliance Control Version and Compliance Control Test. This object is available in API version 66.0 and later.

- **[CmplCtrlVerTestExecution](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplctrlvertestexecution.md)**

  Represents the details captured during the execution of a compliance control test. Details include execution status, results, timing, and recommendations. This object is available in API version 66.0 and later.

- **[CmplValidationProcdControl](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplvalidationprocdcontrol.md)**

  Represents a junction between a Validation Procedure Version and a Compliance Control. This object is available in API version 65.0 and later.

- **[CmplPlcyVerDocExtrctRqst](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplplcyverdocextrctrqst.md)**

  Represents a request to extract documents related to a Compliance Policy Version. This object is available in API version 65.0 and later.

- **[CmplPolicyParticipant](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplpolicyparticipant.md)**

  Represents a Compliant Data Sharing participant user or group with whom a compliance policy is shared. This object is available in API version 66.0 and later.

- **[CmplValidationProcdParam](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplvalidationprocdparam.md)**

  Represents the input parameters passed in the business context when the Compliance API is invoked, and the output parameters expected by the Validation Procedure check. This object is available in API version 65.0 and later.

- **[CmplValidationProcdVer](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplvalidationprocdver.md)**

  Represents a Validation Procedure Version that the business process uses. This object is available in API version 65.0 and later.

- **[CmplValidationProcedure](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplvalidationprocedure.md)**

  Group of Compliance Controls that test the business process actions for compliance. This object is available in API version 65.0 and later.

- **[CmplVldProcdCtrlParmMap](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplvldprocdctrlparmmap.md)**

  Represents the association between a Validation Procedure Control Param Map record and a Context Attribute for a specified Validation Procedure and Control. This object is available in API version 65.0 and later.

- **[CmplVldProcdParticipant](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplvldprocdparticipant.md)**

  Represents a Compliant Data Sharing participant user or group with whom a validation procedure is shared. This object is available in API version 66.0 and later.

- **[ComplianceControl](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-compliancecontrol.md)**

  Represents the business rule that implements compliance requirements. This object is available in API version 65.0 and later.

- **[ComplianceControlVersion](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-compliancecontrolversion.md)**

  Represents the version of the compliance control that implements compliance requirements.. This object is available in API version 65.0 and later.

- **[CompliancePolicy](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-compliancepolicy.md)**

  Represents information on internal policies of the organization. This object is available in API version 65.0 and later.

- **[CompliancePolicyClause](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-compliancepolicyclause.md)**

  Represents the information related to a Compliance Policy outlining specific requirements or sections. This object is available in API version 65.0 and later.

- **[CompliancePlcyClauseVersion](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-complianceplcyclauseversion.md)**

  Represents the version of the Compliance Policy Clause that tracks amendments. This object is available in API version 65.0 and later.

- **[CompliancePlcyCmplClVer](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-complianceplcycmplclver.md)**

  Represents a junction between the Compliance Policy Version and Compliance Policy Clause Version objects. This object is available in API version 65.0 and later.

- **[CmplPlcyClCmplCtlVer](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplplcyclcmplctlver.md)**

  Represents a junction between the Compliance Policy Clause Version and Compliance Control Version objects. This object is available in API version 65.0 and later.

- **[CompliancePolicyVersion](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-compliancepolicyversion.md)**

  Represents the version of the Compliance Policy that tracks amendments. This object is available in API version 65.0 and later.

- **[ComplianceTest](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-compliancetest.md)**

  Represents a test designed to validate compliance with regulatory requirements. This object is available in API version 66.0 and later.

- **[DocumentExtractionRequest](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-documentextractionrequest.md)**

  Represents a request to extract documents. This object is available in API version 65.0 and later.

- **[RegulatoryAuthority](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-regulatoryauthority.md)**

  Represents the authority responsible for issuing licenses, permits, and defining the regulatory code. This object is available in API version 65.0 and later.

- **[Regulation](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-regulation.md)**

  Represents the information on laws and regulations as specified by the regulatory agencies and authorities. This object is available in API version 65.0 and later.

- **[RegulationVersion](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-regulationversion.md)**

  Represents the version of the Regulation that tracks amendments. This object is available in API version 65.0 and later.

- **[RegulationClause](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-regulationclause.md)**

  Represents the information related to a regulation or law outlining specific requirements or sections. This object is available in API version 65.0 and later.

- **[RegulationClauseVersion](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-regulationclauseversion.md)**

  Represents the version of the Regulation Clause that tracks amendments. This object is available in API version 65.0 and later.

- **[RegulationParticipant](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-regulationparticipant.md)**

  Represents a Compliant Data Sharing participant user or group with whom a regulation is shared. This object is available in API version 66.0 and later.

- **[RegClCmplControlVer](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-regclcmplcontrolver.md)**

  Represents a junction between a Regulation Clause Version and a Compliance Control Version. This object is available in API version 65.0 and later.

- **[RegClCmplPlcyClVer](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-regclcmplplcyclver.md)**

  Represents a junction between the Regulation Clause Version and Compliance Policy Clause Version objects. This object is available in API version 65.0 and later.

- **[RegulationVerDocExtrctRqst](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-regulationverdocextrctrqst.md)**

  Represents a request to extract documents related to a Regulation Version. This object is available in API version 65.0 and later.

- **[RegulationVerRegClauseVer](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-regulationverregclausever.md)**

  Represents a junction between a Regulation Version and a Regulation Clause Version. This object is available in API version 65.0 and later.
