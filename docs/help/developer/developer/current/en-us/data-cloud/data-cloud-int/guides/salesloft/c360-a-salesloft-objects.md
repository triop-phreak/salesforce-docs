---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 761405822aa87e04a9ac732949b7d871be9b401f2db342a0d96e1149f6cbd6fc
title: Salesloft Connector Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/salesloft/c360-a-salesloft-objects.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-salesloft-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad08fb3438156b7415443d60625c2198f9d5cfdbfc403607b37e95658e0c283d
products:
  - Data 360
---
# Salesloft Connector Objects

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Objects Supported

| Name                  | Description                 |
| --------------------- | --------------------------- |
| [Accounts](#accounts) | Information about Accounts. |
| [People](#people)     | Information about People.   |

## Accounts

| Name                  | Type     | ReadOnly | References | FilterOnly | Description                                              |
| --------------------- | -------- | -------- | ---------- | ---------- | -------------------------------------------------------- |
| Id [KEY]              | Int      | True     |            | No         | The Id property of the Account table.                    |
| AccountTierId         | Int      | False    |            | No         | The AccountTierId property of the Account table.         |
| ArchivedAt            | Datetime | True     |            | No         | The ArchivedAt property of the Account table.            |
| City                  | String   | False    |            | No         | The City property of the Account table.                  |
| CompanyStageId        | Int      | False    |            | No         | The CompanyStageId property of the Account table.        |
| CompanyType           | String   | False    |            | No         | The CompanyType property of the Account table.           |
| ConversationalName    | String   | True     |            | No         | The ConversationalName property of the Account table.    |
| Country               | String   | False    |            | No         | The Country property of the Account table.               |
| CountsPeople          | Int      | False    |            | No         | The CountsPeople property of the Account table.          |
| CreatedAt             | Datetime | True     |            | No         | The CreatedAt property of the Account table.             |
| CreatorId             | Int      | False    |            | No         | The CreatorId property of the Account table.             |
| CrmId                 | String   | False    |            | No         | The CrmId property of the Account table.                 |
| CrmObjectType         | String   | False    |            | No         | The CrmObjectType property of the Account table.         |
| CrmUrl                | String   | False    |            | No         | The CrmUrl property of the Account table.                |
| Description           | String   | False    |            | No         | The Description property of the Account table.           |
| DoNotContact          | Boolean  | False    |            | No         | The DoNotContact property of the Account table.          |
| Domain                | String   | False    |            | No         | The Domain property of the Account table.                |
| Founded               | String   | False    |            | No         | The Founded property of the Account table.               |
| Industry              | String   | False    |            | No         | The Industry property of the Account table.              |
| LastContactedAt       | Datetime | True     |            | No         | The LastContactedAt property of the Account table.       |
| LastContactedById     | Int      | False    |            | No         | The LastContactedById property of the Account table.     |
| LastContactedPersonId | Int      | False    |            | No         | The LastContactedPersonId property of the Account table. |
| LastContactedType     | String   | False    |            | No         | The LastContactedType property of the Account table.     |
| LinkedinUrl           | String   | False    |            | No         | The LinkedinUrl property of the Account table.           |
| Locale                | String   | False    |            | No         | The Locale property of the Account table.                |
| Name                  | String   | False    |            | No         | The Name property of the Account table.                  |
| OwnerId               | Int      | False    |            | No         | The OwnerId property of the Account table.               |
| OwnerCrmId            | String   | False    |            | No         | The OwnerCrmId property of the Account table.            |
| Phone                 | String   | False    |            | No         | The Phone property of the Account table.                 |
| PostalCode            | String   | False    |            | No         | The PostalCode property of the Account table.            |
| RevenueRange          | String   | False    |            | No         | The RevenueRange property of the Account table.          |
| Size                  | String   | False    |            | No         | The Size property of the Account table.                  |
| State                 | String   | False    |            | No         | The State property of the Account table.                 |
| Street                | String   | False    |            | No         | The Street property of the Account table.                |
| Tags                  | String   | False    |            | No         | The Tags property of the Account table.                  |
| TwitterHandle         | String   | False    |            | No         | The TwitterHandle property of the Account table.         |
| UpdatedAt             | Datetime | True     |            | No         | The UpdatedAt property of the Account table.             |
| Website               | String   | False    |            | No         | The Website property of the Account table.               |
| Archived              | Boolean  | False    |            | No         | The Archived property of the Account table.              |
| TagId                 | Int      | False    |            | No         | The TagId property of the Account table.                 |
| AccountStageId        | Int      | False    |            | No         | The AccountStageId property of the Account table.        |
| OwnerIsActive         | Boolean  | False    |            | No         | The OwnerIsActive property of the Account table.         |

[Return to Top](#objects-supported)

## People

| Name                       | Type     | ReadOnly | References | FilterOnly | Description                                                  |
| -------------------------- | -------- | -------- | ---------- | ---------- | ------------------------------------------------------------ |
| Id [KEY]                   | Int      | True     |            | No         | The Id property of the People table.                         |
| AccountId                  | Int      | False    |            | No         | The AccountId property of the People table.                  |
| Bouncing                   | Boolean  | False    |            | No         | The Bouncing property of the People table.                   |
| City                       | String   | False    |            | No         | The City property of the People table.                       |
| ContactRestrictions        | String   | False    |            | No         | The ContactRestrictions property of the People table.        |
| Country                    | String   | False    |            | No         | The Country property of the People table.                    |
| CountsCalls                | Int      | False    |            | No         | The CountsCalls property of the People table.                |
| CountsEmailsBounced        | Int      | True     |            | No         | The CountsEmailsBounced property of the People table.        |
| CountsEmailsClicked        | Int      | False    |            | No         | The CountsEmailsClicked property of the People table.        |
| CountsEmailsRepliedTo      | Int      | False    |            | No         | The CountsEmailsRepliedTo property of the People table.      |
| CountsEmailsSent           | Int      | False    |            | No         | The CountsEmailsSent property of the People table.           |
| CountsEmailsViewed         | Int      | False    |            | No         | The CountsEmailsViewed property of the People table.         |
| CreatedAt                  | Datetime | True     |            | No         | The CreatedAt property of the People table.                  |
| CrmId                      | String   | False    |            | No         | The CrmId property of the People table.                      |
| CrmObjectType              | String   | False    |            | No         | The CrmObjectType property of the People table.              |
| CrmUrl                     | String   | False    |            | No         | The CrmUrl property of the People table.                     |
| DisplayName                | String   | False    |            | No         | The DisplayName property of the People table.                |
| DoNotContact               | Boolean  | False    |            | No         | The DoNotContact property of the People table.               |
| EmailAddress               | String   | False    |            | No         | The EmailAddress property of the People table.               |
| FirstName                  | String   | False    |            | No         | The FirstName property of the People table.                  |
| FullEmailAddress           | String   | False    |            | No         | The FullEmailAddress property of the People table.           |
| HomePhone                  | String   | False    |            | No         | The HomePhone property of the People table.                  |
| ImportId                   | Int      | False    |            | No         | The ImportId property of the People table.                   |
| JobSeniority               | String   | False    |            | No         | The JobSeniority property of the People table.               |
| LastCompletedStepId        | Int      | False    |            | No         | The LastCompletedStepId property of the People table.        |
| LastCompletedStepCadenceId | Int      | False    |            | No         | The LastCompletedStepCadenceId property of the People table. |
| LastContactedAt            | Datetime | True     |            | No         | The LastContactedAt property of the People table.            |
| LastContactedById          | Int      | False    |            | No         | The LastContactedById property of the People table.          |
| LastContactedType          | String   | False    |            | No         | The LastContactedType property of the People table.          |
| LastName                   | String   | False    |            | No         | The LastName property of the People table.                   |
| LastRepliedAt              | Datetime | True     |            | No         | The LastRepliedAt property of the People table.              |
| LinkedinUrl                | String   | False    |            | No         | The LinkedinUrl property of the People table.                |
| Locale                     | String   | False    |            | No         | The Locale property of the People table.                     |
| MobilePhone                | String   | False    |            | No         | The MobilePhone property of the People table.                |
| MostRecentCadenceId        | Int      | False    |            | No         | The MostRecentCadenceId property of the People table.        |
| OwnerId                    | Int      | False    |            | No         | The OwnerId property of the People table.                    |
| OwnerCrmId                 | String   | False    |            | No         | The OwnerCrmId property of the People table.                 |
| PersonCompanyIndustry      | String   | False    |            | No         | The PersonCompanyIndustry property of the People table.      |
| PersonCompanyName          | String   | False    |            | No         | The PersonCompanyName property of the People table.          |
| PersonCompanyWebsite       | String   | False    |            | No         | The PersonCompanyWebsite property of the People table.       |
| PersonStageId              | Int      | False    |            | No         | The PersonStageId property of the People table.              |
| PersonalEmailAddress       | String   | False    |            | No         | The PersonalEmailAddress property of the People table.       |
| PersonalWebsite            | String   | False    |            | No         | The PersonalWebsite property of the People table.            |
| Phone                      | String   | False    |            | No         | The Phone property of the People table.                      |
| PhoneExtension             | String   | False    |            | No         | The PhoneExtension property of the People table.             |
| SecondaryEmailAddress      | String   | False    |            | No         | The SecondaryEmailAddress property of the People table.      |
| State                      | String   | False    |            | No         | The State property of the People table.                      |
| Tags                       | String   | False    |            | No         | The Tags property of the People table.                       |
| Title                      | String   | False    |            | No         | The Title property of the People table.                      |
| TwitterHandle              | String   | False    |            | No         | The TwitterHandle property of the People table.              |
| UpdatedAt                  | Datetime | True     |            | No         | The UpdatedAt property of the People table.                  |
| WorkCity                   | String   | False    |            | No         | The WorkCity property of the People table.                   |
| WorkCountry                | String   | False    |            | No         | The WorkCountry property of the People table.                |
| WorkState                  | String   | False    |            | No         | The WorkState property of the People table.                  |
| OwnedByGuid                | String   | False    |            | No         | The OwnedByGuid property of the People table.                |
| CanEmail                   | Boolean  | False    |            | No         | The CanEmail property of the People table.                   |
| CanCall                    | Boolean  | False    |            | No         | The CanCall property of the People table.                    |
| TagId                      | Int      | False    |            | No         | The TagId property of the People table.                      |
| OwnerIsActive              | Boolean  | False    |            | No         | The OwnerIsActive property of the People table.              |
| CadenceId                  | Int      | False    |            | No         | The cadenceid property of the People table.                  |

[Return to Top](#objects-supported)
