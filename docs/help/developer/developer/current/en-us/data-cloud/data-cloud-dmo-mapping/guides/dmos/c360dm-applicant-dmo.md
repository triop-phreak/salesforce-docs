---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7da3f8ccf0ece9671f095e00591971c657b646c80a723d4a02c73cc796a1ad88
title: Applicant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-applicant-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-applicant-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78f1f48791901fe9399a5d388c9ead2df8f14cc9f9bc536e5266a13528309a1c
products:
  - Data 360
---
# Applicant DMO

The Applicant DMO represents an individual or group that's requesting something from an organization, such as a loan or admission to a university.

## API Name

`ssot__Applicant_dlm`

## Category

Profile

## Primary Subject Area

Application Form

## Primary Key Label

Applicant ID (`ssot_Id_c`).

## Relationships

| DMO Label | DMO Field Label    | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin |
| --------- | ------------------ | ----------------- | ----------------- | ----------------------- | --------------------- |
| Applicant | Account Contact Id | Many To One (N:1) | Account Contact   | Id                      | Lending               |
| Applicant | Account Id         | Many To One (N:1) | Account           | Id                      | Lending               |
| Applicant | Individual Id      | Many To One (N:1) | Individual        | Id                      | Lending               |
| Applicant | Party Profile Id   | Many To One (N:1) | Party Profile     | Id                      | Lending               |
| Applicant | Application Id     | Many To One (N:1) | Application       | Id                      | Lending               |

## Fields

| Label                   | API Name                         | Description                              | Data Type | Data Bundle or Origin |
| ----------------------- | -------------------------------- | ---------------------------------------- | --------- | --------------------- |
| Unique Reference Number | `ssot__UniqueReferenceNumber__c` | The applicant's unique reference number. | Text      | Lending               |
| Account                 | `ssot__Account__c`               | The applicant's related account.         | Text      | Lending               |
| Account Contact         | `ssot__AccountContactId__c`      | The applicant's related account contact. | Text      | Lending               |
| Party Profile           | `ssot__PartyProfile__c`          | The applicant's related party profile.   | Text      | Lending               |
| Applicant Role          | `ssot__ApplicantRole__c`         | The applicant's related role.            | Text      | Lending               |
| Applicant Stage         | `ssot__ApplicantStageId__c`      | The applicant's related stage.           | Text      | Lending               |
| Applicant Phone Type    | `ssot__ApplicantPhoneType__c`    | The applicant's related phone type.      | Text      | Lending               |
| First Name              | `ssot__FirstName__c`             | The applicant's first name.              | Text      | Lending               |
| Last Name               | `ssot__LastName__c`              | The applicant's last name.               | Text      | Lending               |
| Middle Name             | `ssot__MiddleName__c`            | The applicant's middle name.             | Text      | Lending               |
| Prefix                  | `ssot__Prefix__c`                | The applicant's prefix.                  | Text      | Lending               |
| Salutation              | `ssot__Salutation__c`            | The applicant's salutation.              | Text      | Lending               |
| Suffix                  | `ssot__Suffix__c`                | The applicant's suffix.                  | Text      | Lending               |
| Birth Date              | `ssot__BirthDate__c`             | The applicant's date of birth.           | Text      | Lending               |
| Phone Number            | `ssot__PhoneNumber__c`           | The applicant's phone number.            | Text      | Lending               |
