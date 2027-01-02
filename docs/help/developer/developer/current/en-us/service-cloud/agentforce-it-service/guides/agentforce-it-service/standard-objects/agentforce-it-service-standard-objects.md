---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bb7c8a83dee850cc855134b2105193099786576c0944e72b802eee2198da683
title: Agentforce IT Service Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/agentforce-it-service-standard-objects.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/agentforce-it-service-standard-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8abf21079d2ba32e4cd30ed54678fde1d1f0abd4c99ae7a5b211b3610bd25535
products:
  - Agentforce IT Service
---

# Agentforce IT Service Standard Objects

Agentforce IT Service data model provides objects and fields to track and manage IT issues and service requests. Use these objects to manage your IT service processes.

|Required Editions|
|-----------------|
|Available in: Lightning Experience|
|Available in: **Enterprise**, and **Unlimited** Editions|

-   **[AssetActivity](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-assetactivity.md)**  


    Represents an activity that changes an asset's status, location, or ownership. This object is available in API version 67.0 and later.

-   **[AssetActivityFieldChange](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-assetactivityfieldchange.md)**  


    Represents a change to an asset field value that occurred during an asset activity. This object is available in API version 67.0 and later.

-   **[AssetDepreciationLog](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-assetdepreciationlog.md)**  


    Records activity, status updates, and errors generated during the asset depreciation process. This object is available in API version 67.0 and later.

-   **[AssetServiceRequest](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-assetservicerequest.md)**  


    Junction entity used to link Multiple ServiceRequest to an Asset and Multiple Assets to a ServiceRequest This object is available in API version 66.0 and later.

-   **[CertDisposalOrderLineItem](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-certdisposalorderlineitem.md)**  


    Links an individual asset to a certificate of disposal for audit traceability. This object is available in API version 67.0 and later.

-   **[CertificateOfDisposal](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-certificateofdisposal.md)**  


    Stores the proof of disposal for compliance and audit purposes. This object is available in API version 67.0 and later.

-   **[CertificateOfDisposalHistory](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-certificateofdisposalhistory.md)**  


    Represents the history of changes made to a certificate of disposal. This object is available in API version 67.0 and later.

-   **[CertificateOfDisposalShare](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-certificateofdisposalshare.md)**  


    Represents a sharing entry on a certificate of disposal. This object is available in API version 67.0 and later.

-   **[ChangeRequestCnfgItem](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-changerequestcnfgitem.md)**  


    Represents the relationship between a change request and a configuration item reference. This object is available in API version 65.0 and later.

-   **[ChangeRequestConflict](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-changerequestconflct.md)**  


    Represents the details related to a conflict between a change request and other scheduled activities, such as scheduled events or other change requests that are planned for deployment in the same period. This object is available in API version 66.0 and later.

-   **[CnfgItemChangeEvent](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgitemchangeevent.md)**  


    Stores Configuration Item (CI) change events when a CI is created or updated in CMDB and matches a CI Type that's enabled for asset tracking. This object is available in API version 66.0 and later.

-   **[ConfigurationItem](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-configurationitem.md)**  


    Represents a record in the core Salesforce system that refers to a configuration item record stored in an external system. This object is available in API version 65.0 and later.

-   **[CnfgMgmtCredential](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtcredential.md)**  


    Represents authentication information needed to access and interact with various IT devices and systems during the discovery processes. For example, SSH key. This object is available in API version 65.0 and later.

-   **[CnfgMgmtDiscoveryAgent](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtdiscoveryagent.md)**  


    Represents an installed discovery agent on a system. Serves as a child object of Discovery Agent and tracks individual agent instances across the environment. This object is available in API version 65.0 and later.

-   **[CnfgMgmtDiscoveryAgentDef](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtdiscoveryagentdef.md)**  


    Represents discovery agents installed on various operating systems. Acts as a parent object that groups agent instances by type and operating system. Captures metadata such as version and upgrade preferences. This object is available in API version 65.0 and later.

-   **[CnfgMgmtDiscoveryApp](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtdiscoveryapp.md)**  


    Represents the definition of a discovery application used for agentless discovery. These applications are installed on customer network hosts and are used to scan other devices in the environment.  This object is available in API version 65.0 and later.

-   **[CnfgMgmtDiscoveryProbe](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtdiscoveryprobe.md)**  


    Represents the definition of probe types that determine which commands or scripts are executed during a discovery scan. For example, deep host scan, basic host scan, or vcenter scan. This object is available in API version 65.0 and later.

-   **[CnfgMgmtDiscoverySchd](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtdiscoveryschd.md)**  


    Represents the definition of a schedule that controls when a discovery scan should run. For example, a daily or weekly cron-based schedule for scanning cloud infrastructure. This object is available in API version 65.0 and later.

-   **[CnfgMgmtDiscoveryTarget](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtdiscoverytarget.md)**  


    Represents the definition of a logical grouping of endpoints or environments to be scanned during IT infrastructure or asset discovery. For example, New York datacenter, Washington office ground floor, or AWS Staging. This object is available in API version 65.0 and later.

-   **[CnfgMgmtDiscoveryTgtCrdl](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtdiscoverytgtcrdl.md)**  


    Represents the credentials associated with a specific discovery target. Credentials are used to authenticate and execute commands during the scan. This object is available in API version 65.0 and later.

-   **[CnfgMgmtDiscoveryTgtParm](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtdiscoverytgtparm.md)**  


    Represents the definition of parameters used to control or refine cloud infrastructure scans. For example, imported items such as virtual machines, ports, or host names. This object is available in API version 65.0 and later.

-   **[DepreciationPlan](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-depreciationplan.md)**  


    Represents the rules and methods used to calculate the depreciation value of an asset. This object is available in API version 66.0 and later.

-   **[DisposalOrder](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-disposalorder.md)**  


    Manages the disposal of IT hardware assets, tracking the method, vendor, costs, and status. This object is available in API version 67.0 and later.

-   **[DisposalOrderHistory](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-disposalorderhistory.md)**  


    Represents the history of changes made to a disposal order. This object is available in API version 67.0 and later.

-   **[DisposalOrderLineItem](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-disposalorderlineitem.md)**  


    Represents an individual asset linked to a disposal order. This object is available in API version 67.0 and later.

-   **[DisposalOrderLineItemHistory](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-disposalorderlineitemhistory.md)**  


    Represents the history of changes made to a disposal order line item. This object is available in API version 67.0 and later.

-   **[DisposalOrderShare](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-disposalordershare.md)**  


    Represents a sharing entry on a disposal order. This object is available in API version 67.0 and later.

-   **[IncidentConfigurationItem](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-incidentconfigurationitem.md)**  


    Represents the relationship between an incident and a configuration item reference. This object is available in API version 65.0 and later.

-   **[ObjectMilestonePauseTime](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-objectmilestonepausetime.md)**  


    Represents the details related to the duration, start and end times of when users pause and resume milestones for a specific object. This object is available in API version 65.0 and later.

-   **[ProblemConfigurationItem](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-problemconfigurationitem.md)**  


    Represents the relationship between a problem and a configuration item reference. This object is available in API version 65.0 and later.

-   **[Release](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-release.md)**  


    Represents a release for service management operations, such as incidents, problems, and change requests. A release is a period during which new or updated service operations are deployed. This object is available in API version 65.0 and later.

-   **[ReleaseParticipant](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-releaseparticipant.md)**  


    Represents the relationship between a release and a user or group who participates in a release, such as an owner or a manager. This object is available in API version 65.0 and later.

-   **[ReleaseRelatedRecord](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-releaserelatedrecord.md)**  


    Represents the relationship between a release and a record, such as incident, problem, or change request. This object is available in API version 65.0 and later.

-   **[SrvcMgmntApprovalAssignment](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-srvcmgmntapprovalassignment.md)**  


    Represents the relationship between a service operation and a group or user to which the operation is assigned by default for approval. This object is available in API version 65.0 and later.

-   **[SrvcMgmntRecEvntAsgnt](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-srvcmgmntrecevntasgnt.md)**  


    Represents the relationship between events automatically created by the system and assigned to a related record, such as a release or a change request. This object is available in API version 65.0 and later.

-   **[SrvcMgmntRuleAssignment](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-srvcmgmntruleassignment.md)**  


    Represents the relationship between a business operation and a group or user to which the operation is assigned by default. This object is available in API version 65.0 and later.

-   **[ServiceManagementPrivilege](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-servicemanagementprivilege.md)**  


    Represents an individual service management privilege available in the system, including its type, scope, and permitted level of access. This object is available in API version 66.0 and later.


