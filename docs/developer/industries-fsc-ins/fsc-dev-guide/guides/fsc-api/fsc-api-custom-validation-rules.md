---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d635d671d4f1e00b0b900db06020f5b14d611defb5368b806dc785202a9ed64
title: Financial Services Cloud Custom Validation Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-api-custom-validation-rules.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-api-custom-validation-rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 180b344d5fe71c610f4b2cdefd2b35d42145949f0bbbd941280c9d1a72691406
products:
  - Financial Services
---

# Financial Services Cloud Custom Validation Rules

Custom validation rules ensure the integrity of your Financial Services Cloud data.

Custom validation rules use the `FinServ` namespace prefix. For example, FinServ__NonPortalUserReferrer is a custom validation rule on Account that validates that internal referrers are Salesforce users.

## Financial Services Cloud Quick Reference for Validation Rules

|Validation Rule Name|Host Object|Default Status|
|--------------------|-----------|--------------|
|NonPortalUserReferrer|Account|Active|
|NotAllowingConversionFromIndividual (retired)|Account|Inactive|
|NotAllowingConversionToIndividual (retired)|Account|Inactive|
|SingleReferredByEntryByRecord|Account|Active|
|AARCanOnlyBeDeactivated|AccountAccountRelation|Active|
|AccountAndRelatedAccountCannotBeSame|AccountAccountRelation|Active|
|AccountCannotBeAnIndividual|AccountAccountRelation|Active|
|CannotCreateInactiveRecord|AccountAccountRelation|Active|
|InactiveAARCannotBeEdited|AccountAccountRelation|Active|
|NoJointOwnerForIndividualAccounts|AssetsAndLiabilities|Active|
|PrimaryAndJointOwnerCannotBeSame|AssetsAndLiabilities|Active|
|BirthdateCannotBeInFuture|Contact|Active|
|CannotHaveMoreThanOnePrimaryAddress|Contact|Active|
|ContactCannotBeAssociatedToHousehold|Contact|Active|
|IndividualCannotHaveMoreThanOneContact (retired)|Contact|Inactive|
|NonPortalUserReferrer|Contact|Active|
|NotAllowingConversionFromIndividual (retired)|Contact|Inactive|
|NotAllowingConversionToIndividual (retired)|Contact|Inactive|
|SingleReferredByEntryByRecord|Contact|Active|
|CannotCreateInactiveRecord|ContactContactRelation|Active|
|CCRCanOnlyBeDeactivated|ContactContactRelation|Active|
|ContactAndRelatedContactCannotBeSame|ContactContactRelation|Active|
|InactiveCCRCannotBeEdited|ContactContactRelation|Active|
|YearOfGradCannotBeInFuture|Education|Active|
|EndDateCannotBeInFuture|Employment|Active|
|StartDateCannotBeInFuture|Employment|Active|
|StartDateCannotBeLaterThanEndDate|Employment|Active|
|ManagedAndHeldAwayCannotBeBothSelected|FinancialAccount|Active|
|NoJointOwnerForIndividualAccounts|FinancialAccount|Active|
|PrimaryAndJointOwnerCannotBeSame|FinancialAccount|Active|
|CannotCreateInactiveRecord|FinancialAccountRole|Active|
|FARCannotBeModified|FinancialAccountRole|Active|
|InactiveFARCannotBeEdited|FinancialAccountRole|Active|
|InactiveRecordCannotBeReactivated (retired)|FinancialAccountRole|Active|
|OwnershipRolesCannotBeDeactivated|FinancialAccountRole|Active|
|OwnershipRolesCannotBeModified (retired)|FinancialAccountRole|Active|
|RelatedAccountOrContactRequired|FinancialAccountRole|Active|
|RoleIsMandatory|FinancialAccountRole|Active|
|ExpDateCannotBeLaterThanStart|IdentificationDocument|Active|
|IssueDateCannotBeInFuture|IdentificationDocument|Active|
|VerificationDateTimeCannotBeInFuture|IdentificationDocument|Active|
|NonPortalUserReferrer|Lead|Active|
|SingleReferredByEntryByRecord|Lead|Active|
|NonPortalUserReferrer|Opportunity|Active|
|SingleReferredByEntryByRecord|Opportunity|Active|
|ProhibitUpdates|ReciprocalRole|Active|
|AccountOrFinancialAccountRequired|Revenue|Active|

## Validation Rule Details

|Object|Validation Rule Details|
|------|-----------------------|
|Account|NonPortalUserReferrer: Validation fails if the value of the `UserType` field on the ReferredByUser is not `Standard`.<br/> NotAllowingConversionFromIndividual (retired): This validation rule has been retired.<br/> NotAllowingConversionToIndividual (retired): This validation rule has been retired.<br/> SingleReferredByEntryByRecord: Validation fails if both `ReferredByUser__c` and `ReferredByContact__c` are not blank.|
|AccountAccountRelation|AARCanOnlyBeDeactivated: Validation fails if `Account__c` or `RelatedAccount__c` is changed on an existing record.<br/> AccountAndRelatedAccountCannotBeSame: Validation fails if `Account__c` is the same as `RelatedAccount__c`.<br/> AccountCannotBeAnIndividual: : Validation fails if the `IndividualType__c` field on the account or related account is set to `Individual`.<br/> CannotCreateInactiveRecord: : Validation fails if a record is marked inactive when created.<br/> InactiveAARCannotBeEdited: Validation fails if a user tries to edit an existing record that’s marked inactive.|
|AssetsAndLiabilities|NoJointOwnerForIndividualAccounts: Validation fails if the `JointOwner__c` field is not blank and`Ownership__c` field value is `Individual`.<br/> PrimaryAndJointOwnerCannotBeSame: Validation fails if the `PrimaryOwner__c` is the same as the `JointOwner__c`.|
|Contact|BirthdateCannotBeInFuture: Validation fails if `birthdate__c` is in the future.<br/> CannotHaveMoreThanOnePrimaryAddress: Validation fails if more than one address (mailing, billing, shipping, or other) is marked as primary.<br/> ContactCannotBeAssociatedToHousehold: Validation fails if account record type is `IndustriesHousehold`.<br/> IndividualCannotHaveMoreThanOneContact (retired): This validation rule has been retired.<br/> NonPortalUserReferrer: Validation fails if the value of the `UserType` field on the ReferredByUser is not `Standard`.<br/> NotAllowingConversionFromIndividual (retired): This validation rule has been retired.<br/> NotAllowingConversionToIndividual (retired): This validation rule has been retired.<br/> SingleReferredByEntryByRecord: Validation fails if both `ReferredByUser__c` and `ReferredByContact__c` are not blank.|
|ContactContactRelation|CannotCreateInactiveRecord: Validation fails if a record is marked inactive when created.<br/> CCRCanOnlyBeDeactivated: Validation fails if the contact, related contact, or role is changed on an existing record.<br/> ContactAndRelatedContactCannotBeSame: Validation fails if the contact is the same as the related contact.<br/> InactiveCCRCannotBeEdited: Validation fails if a user tries to edit an existing record that’s marked inactive.|
|Education|YearOfGradCannotBeInFuture: Validation fails if the year of `GraduationDate__c` is after this year.|
|Employment|EndDateCannotBeInFuture: Validation fails if `EndDate__c` is after today.<br/> StartDateCannotBeInFuture: Validation fails if `StartDate__c` is after today.<br/> StartDateCannotBeLaterThanEndDate: Validation fails if `StartDate__c` is later than `EndDate__c`.|
|FinancialAccount|ManagedAndHeldAwayCannotBeBothSelected: Validation fails if both `Managed__c` and `HeldAway__c` are checked.<br/> NoJointOwnerForIndividualAccounts: Validation fails if `JointOwner__c`is not blank and `Ownership__c` is `Individual`.<br/> PrimaryAndJointOwnerCannotBeSame: Validation fails if `PrimaryOwner__c` is the same as `JointOwner__c`.|
|FinancialAccountRole|CannotCreateInactiveRecord: Validation fails if the `EndDate__c` is blank and the record is inactive.<br/> FARCannotBeModified: Validation fails if `RelatedAccount__c`, `RelatedContact__c`, `FinancialAccount__c`, or `Role__c` is changed on an existing record.<br/> InactiveFARCannotBeEdited: Validation fails when any edits are made to an existing inactive record.<br/> InactiveRecordCannotBeReactivated (retired): This validation rule has been retired.<br/> OwnershipRolesCannotBeDeactivated: Validation fails if an inactive record is updated to active.<br/> OwnershipRolesCannotBeModified (retired): This validation rule has been retired.<br/> RelatedAccountOrContactRequired: Validation fails if `RelatedAccount__c` and `RelatedContact__c` are both blank.<br/> RoleIsMandatory: Validation fails if `Role` is blank.|
|IdentificationDocument|ExpDateCannotBeLaterThanStart: Validation fails if `IssueDate__c` is after the `ExpirationDate__c`.<br/> IssueDateCannotBeInFuture: Validation fails if `IssueDate__c` is after today.<br/> VerificationDateTimeCannotBeInFuture: Validation fails if `VerificationOn__c` is in the future.|
|Lead|NonPortalUserReferrer: Validation fails if the value of the `UserType` field on the ReferredByUser is not `Standard`.<br/> SingleReferredByEntryByRecord: Validation fails if `ReferredByUser__c` and `ReferredByContact__c` are both blank or both not blank.|
|Opportunity|NonPortalUserReferrer: Validation fails if the value of the `UserType` field on the ReferredByUser is not `Standard`.<br/> SingleReferredByEntryByRecord: Validation fails if both `ReferredByUser__c` and `ReferredByContact__c` are not blank.|
|ReciprocalRole|ProhibitUpdates: Validation fails if `CreateInverseRole__c`, `Name`, `InverseRole__c`, or `RecordTypeId` is changed.|
|Revenue|AccountOrFinancialAccountRequired: Validation fails if `Account__c` and `FinancialAccount__c` are both blank or both not blank.|

