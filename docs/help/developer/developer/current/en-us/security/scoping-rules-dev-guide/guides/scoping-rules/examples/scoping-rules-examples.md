---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9eb2f42160a24f751dd5d60d6b77be4af6143dfdb1a1e6982c134e7b6fe1dd59
title: Example Scenarios
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/scoping-rules-dev-guide/guides/scoping-rules/examples/scoping-rules-examples.md
canonical_url: https://developer.salesforce.com/docs/platform/scoping-rules-dev-guide/guide/scoping-rules-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44405cf957b23b4c6259cad1d7225f7cca4e9cc2f0a6950356d714b836b1f2f0
products:
  - Security
---

# Example Scenarios

These sample scoping rules provide relevant records to users.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Performance**,**Unlimited**, and **Developer** editions.|

-   **[Display a Branch Location’s Records by Default](https://developer.salesforce.com/docs/platform/scoping-rules-dev-guide/guide/scoping-rules-example-location.md)**  


    This scoping rule displays task records associated with a particular bank branch location by default. A custom field called Branch__c stores the bank’s branch locations.

-   **[Display a Department’s Records by Default](https://developer.salesforce.com/docs/platform/scoping-rules-dev-guide/guide/scoping-rules-example-dept.md)**  


    This scoping rule displays contact records associated with a particular department by default for a user who works on them. The rule dynamically matches the contact owner's department with the current user's department.

-   **[Display a Division’s Tasks by Default](https://developer.salesforce.com/docs/platform/scoping-rules-dev-guide/guide/scoping-rules-example-division.md)**  


    This scoping rule displays records associated with a particular division by default for a user.

-   **[Scope Records Using Multiple String or ID Values in Record Criteria](https://developer.salesforce.com/docs/platform/scoping-rules-dev-guide/guide/scoping-rules-example-multiple-values.md)**  


    This scoping rule allows active users to scope the records they see to records whose Name__c field matches the rule’s record criteria value. The record criteria contains strings separated by a comma. ID values are also supported. Double-quotes specify that the value inside the quotes isn’t considered a delimiter.


