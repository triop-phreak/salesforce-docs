---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 033cd11fce138e818f8d871f495347f6438f2ab5cf8b09f7366bc4ccad02f9bf
title: Access to Provider Network Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-provider-data-model-permissions.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-provider-data-model-permissions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 066af6b311aa58eb3d6614770f8f92b480e87b6ca5bbb9233ed9e4eb5c4765c0
products:
  - Health
---

# Access to Provider Network Management

The provider network management standard objects are available to users with the Health Cloud Platform and Provider Network Management permission set licenses and the Health Foundation permission set.

The provider network management data model is available in API version 52.0 and later. You must have the Health Cloud Provider Network Management Add On license, which contains the Health Cloud Provider Network Management platform license and the Health Cloud Provider Network Management user permission set license.

Some of the objects are available in your org even before enabling this org pref because they’re part of other data models in Health Cloud or other Salesforce products. These objects need the Health Cloud Provider Network Management Add On license to be enabled before you can use them:

-   Application Case
-   Individual Application
-   Insurance Policy
-   Person Employment
-   Provider Network Tier
-   Provider Network Contract
-   Care Fee Schedule Item
-   Fee Schedule Definition
-   Contract Payment Agreement
-   Standard Care Fee Agreement
-   Categorized Care Fee Agreement
-   Capitation Care Fee Agreement
-   Shared Saving Payment Agreement
-   Percentile Care Fee Agreement
-   Bundled Care Fee Agreement
-   Preventive Care Agreement

And these fields are added to existing objects when you enable the Health Cloud Provider Network Management Add On license.

- Business License

    - : 
      -   IsPrimaryLicense
      -   IssueDate
      -   LicenseNumber

- Care Provider Adverse Action

    - : 
      -   ActionIssueDate
      -   IncidentDate
      -   IncidentReportedDate
      -   InsurancePolicyNumber
      -   InsuranceProviderName
      -   PenaltyAmount
      -   RegulatoryBody
      -   RegulatoryBodyType

- Person Education

    - : 
      -   InstitutionAddress
      -   ProgramName
      -   CertificateIdentifier

