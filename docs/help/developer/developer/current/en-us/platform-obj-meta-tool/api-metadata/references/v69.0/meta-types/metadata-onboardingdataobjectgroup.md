---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cde073c4c581a77b5acdaea71708674dc5c03915efa05d3170a1ad865b62fa1e
title: OnboardingDataObjectGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-onboardingdataobjectgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-onboardingdataobjectgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d0290dafb6c06a7bf12b61dd20bf18cc2ce9a371271a2b890c6b404de8ce53e
products:
  - Salesforce Platform
---
# OnboardingDataObjectGroup

Represents a configuration that groups fields from one or more objects for a specific business purpose. For example, the Customer Contact Information onboarding data object group includes Name, Email, Phone Number, and Address.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

OnboardingDataObjectGroup components have the suffix `.onboardingDataObjectGroup` and are stored in the `onboardingDataObjectGroups` folder.

## Version

Introduced in API version 66.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** Description of the onboarding data object group.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. A user-friendly name for OnboardingDataObjectGroup, which is defined when the OnboardingDataObjectGroup is created.

### usageType

- **Type:** OnboardingDataObjGrpUsageType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Specifies the purpose of the onboarding data object group.
- **Possible values:**
  - **DocumentValidation**
  - **ValidityPeriod**

### versionDetail

- **Type:** [OnboardingDataObjGrpVer[]](#onboardingdataobjgrpver-type)
- **Required:** No
- **Description:** Versions of the onboarding data object group, which define the computation settings and related data objects.

## OnboardingDataObject Type

Represents a data object within an onboarding data object group, specifying the target object and its field configurations. For example, Party Profile and Party Profile Address are objects within the Customer Information onboarding object data group.

### Fields

#### businessContext

- **Type:** OnboardingDataObjBusContext (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Specifies the business context or scenario in which this validity configuration is applicable.
- **Possible values:**
  - **KYC_VALIDITY**
  - **DVC**

#### fieldDetail

- **Type:** [OnboardingDataObjectField[]](#onboardingdataobjectfield-type)
- **Required:** No
- **Description:** Details of the fields within the data object.

#### name

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Target sObject type for this data object.
- **Possible values:**
  - **Account**
  - **Applicant**
  - **ApplicationForm**
  - **ApplicationFormProduct**
  - **ApplicationFormSellerItem**
  - **Contact**
  - **IdentityDocument**
  - **Opportunity**
  - **PartyCreditProfile**
  - **PartyExpense**
  - **PartyFinancialAsset**
  - **PartyFinancialAssetLien**
  - **PartyFinancialLiability**
  - **PartyFinclAssetAddlOwner**
  - **PartyFinclLiabAddlBrwr**
  - **PartyIdentityVerification**
  - **PartyIdentityVerificationStep**
  - **PartyIncome**
  - **PartyProfile**
  - **PartyProfileAddress**
  - **PartyProfileRisk**
  - **PartyScreeningSummary**
  - **PersonEmployment**

#### partyProfileDataObjectValidityDefinition

- **Type:** string
- **Required:** No
- **Description:** Reference to the [PartyProfileDataObjectValidityDefinition](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-partyprofiledataobjectvaliditydefinition.md) metadata type that defines validity settings for this data object.

#### pathToRoot

- **Type:** string
- **Required:** No
- **Description:** Relationship of the path from this data object to the root object in the hierarchy.

#### relatedObjectRole

- **Type:** RelatedOnboardingDataObjRole (enumeration of type string)
- **Required:** No
- **Description:** Specifies the type of relationship between this record and related onboarding data object record. Valid values are `Parent` and `Child`.

#### relatedOnboardingDataObjRecord

- **Type:** string
- **Required:** No
- **Description:** Reference to a related onboarding data object record.

#### targetObjectRelationshipField

- **Type:** string
- **Required:** No
- **Description:** API name of the target object's field that links this record to the related onboarding data object record.

## OnboardingDataObjectField Type

Represents a field within an onboarding data object group. For example, Email Address of Party Profile is a field in the Customer Information group.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. API name of the field on the target object.

## OnboardingDataObjGrpVer Type

Represents a version of an onboarding data object group, containing computation settings and the related data objects.

### Fields

#### computationSource

- **Type:** string
- **Required:** No
- **Description:** Unique name of the component that contains the computation logic to determine the group's validity, such as a Flow ID or ExpressionSet ID.

#### computationType

- **Type:** OnboardingDataObjGrpCompType (enumeration of type string)
- **Required:** No
- **Description:** Specifies the type of computation that's used for validity calculations of the onboarding data object group version.
- **Possible values:**
  - **Formula**
  - **StandardMinimumValidity**

#### objectDetail

- **Type:** [OnboardingDataObject[]](#onboardingdataobject-type)
- **Required:** No
- **Description:** Details of the data objects within this version.

#### onbrdDataObjGrpDocCatgMap

- **Type:** [OnbrdDataObjGrpDocCatgMap[]](#onbrddataobjgrpdoccatgmap-type)
- **Required:** No
- **Description:** Junction object that maps onboarding data category version, document type, and document category.

#### status

- **Type:** OnboardingDataObjVerGrpStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Status of the onboarding data object group version.
- **Possible values:**
  - **Active**
  - **Inactive**

## OnbrdDataObjGrpDocCatgMap Type

Represents a configuration that maps a document type and a document category to a specific onboarding data object group version.

### Fields

#### documentCategory

- **Type:** string
- **Required:** No
- **Description:** Required. Category that's used to group the document checklist items.

#### documentType

- **Type:** string
- **Required:** No
- **Description:** Type of file that's uploaded or attached in the document checklist item.

## Declarative Metadata Sample Definition

The following is an example of an OnboardingDataObjectGroup component where usageType is ValidityPeriod.

```
<?xml version="1.0" encoding="UTF-8"?>
<OnboardingDataObjectGroup xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>description text</description>
    <masterLabel>Field Group Valid Configuration</masterLabel>
    <usageType>ValidityPeriod</usageType>
    <versionDetail>
        <computationType>StandardMinimumValidity</computationType>
        <objectDetail>
            <businessContext>KYC_VALIDITY</businessContext>
            <fieldDetail>
                <name>Status</name>
            </fieldDetail>
            <name>PartyFinancialAssetLien</name>
            <pathToRoot>PartyFinancialAsset.PartyProfile.Id</pathToRoot>
            <relatedObjectRole>Parent</relatedObjectRole>
            <targetObjectRelationshipField>PartyFinancialAsset</targetObjectRelationshipField>
        </objectDetail>
        <objectDetail>
            <businessContext>KYC_VALIDITY</businessContext>
            <fieldDetail>
                <name>ValuationAmount</name>
            </fieldDetail>
            <fieldDetail>
                <name>VerificationStatus</name>
            </fieldDetail>
            <name>PartyFinancialAsset</name>
            <pathToRoot>PartyProfile.Id</pathToRoot>
            <relatedObjectRole>Parent</relatedObjectRole>
            <targetObjectRelationshipField>PartyProfile</targetObjectRelationshipField>
        </objectDetail>
        <objectDetail>
            <businessContext>KYC_VALIDITY</businessContext>
            <fieldDetail>
                <name>IncomeAmount</name>
            </fieldDetail>
            <name>PartyIncome</name>
            <pathToRoot>Party.Id</pathToRoot>
            <relatedObjectRole>Parent</relatedObjectRole>
            <targetObjectRelationshipField>Party</targetObjectRelationshipField>
        </objectDetail>
        <objectDetail>
            <businessContext>KYC_VALIDITY</businessContext>
            <fieldDetail>
                <name>CreditScore</name>
            </fieldDetail>
            <fieldDetail>
                <name>EmploymentType</name>
            </fieldDetail>
            <name>PartyProfile</name>
            <pathToRoot>Id</pathToRoot>
        </objectDetail>
        <status>Inactive</status>
    </versionDetail>
</OnboardingDataObjectGroup>
```

This is an example of an OnboardingDataObjectGroup component where usageType is DocumentValidation.

```
<?xml version="1.0" encoding="UTF-8"?>
<OnboardingDataObjectGroup xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>description text</description>
     <masterLabel>Application Form DVC Orig</masterLabel>
    <usageType>DocumentValidation</usageType>
    <versionDetail>
        <objectDetail>
            <businessContext>DVC</businessContext>
            <fieldDetail>
                <name>BureauReportedFirstName</name>
            </fieldDetail>
            <fieldDetail>
                <name>Name</name>
            </fieldDetail>
            <fieldDetail>
                <name>Id</name>
            </fieldDetail>
            <name>PartyCreditProfile</name>
            <pathToRoot>ReferenceObject.ApplicationForm.Id</pathToRoot>
            <relatedObjectRole>Parent</relatedObjectRole>
            <targetObjectRelationshipField>ReferenceObject</targetObjectRelationshipField>
        </objectDetail>
        <objectDetail>
            <businessContext>DVC</businessContext>
            <fieldDetail>
                <name>ApplicantId</name>
            </fieldDetail>
            <name>PartyFinancialAsset</name>
            <pathToRoot>Applicant.ApplicationForm.Id</pathToRoot>
            <relatedObjectRole>Parent</relatedObjectRole>
            <targetObjectRelationshipField>Applicant</targetObjectRelationshipField>
        </objectDetail>
        <objectDetail>
            <businessContext>DVC</businessContext>
            <fieldDetail>
                <name>Name</name>
            </fieldDetail>
            <fieldDetail>
                <name>ProductId</name>
            </fieldDetail>
            <fieldDetail>
                <name>RequestedAmount</name>
            </fieldDetail>
            <fieldDetail>
                <name>RequestedMonthlyPayment</name>
            </fieldDetail>
            <fieldDetail>
                <name>RequestedTerm</name>
            </fieldDetail>
            <fieldDetail>
                <name>Stage</name>
            </fieldDetail>
            <fieldDetail>
                <name>SystemModstamp</name>
            </fieldDetail>
            <fieldDetail>
                <name>TotalBrandOwnedItemAmt</name>
            </fieldDetail>
            <fieldDetail>
                <name>TotalVendorOwnedItemAmt</name>
            </fieldDetail>
            <name>ApplicationFormProduct</name>
            <pathToRoot>ApplicationForm.Id</pathToRoot>
            <relatedObjectRole>Parent</relatedObjectRole>
            <targetObjectRelationshipField>ApplicationForm</targetObjectRelationshipField>
        </objectDetail>
        <objectDetail>
            <businessContext>DVC</businessContext>
            <fieldDetail>
                <name>Name</name>
            </fieldDetail>
            <name>ApplicationForm</name>
            <pathToRoot>Id</pathToRoot>
        </objectDetail>
        <objectDetail>
            <businessContext>DVC</businessContext>
            <fieldDetail>
                <name>FirstName</name>
            </fieldDetail>
            <fieldDetail>
                <name>LastName</name>
            </fieldDetail>
            <fieldDetail>
                <name>Name</name>
            </fieldDetail>
            <name>Applicant</name>
            <pathToRoot>ApplicationForm.Id</pathToRoot>
            <relatedObjectRole>Parent</relatedObjectRole>
            <targetObjectRelationshipField>ApplicationForm</targetObjectRelationshipField>
        </objectDetail>
        <objectDetail>
            <businessContext>DVC</businessContext>
            <fieldDetail>
                <name>AccountId</name>
            </fieldDetail>
            <fieldDetail>
                <name>ApplicantId</name>
            </fieldDetail>
            <fieldDetail>
                <name>ApplicationFormId</name>
            </fieldDetail>
            <fieldDetail>
                <name>InterestRate</name>
            </fieldDetail>
            <fieldDetail>
                <name>LastReferencedDate</name>
            </fieldDetail>
            <fieldDetail>
                <name>LastViewedDate</name>
            </fieldDetail>
            <fieldDetail>
                <name>Lender</name>
            </fieldDetail>
            <fieldDetail>
                <name>Name</name>
            </fieldDetail>
            <fieldDetail>
                <name>ShareType</name>
            </fieldDetail>
            <fieldDetail>
                <name>SourceSystemIdentifier</name>
            </fieldDetail>
            <name>PartyFinancialLiability</name>
            <pathToRoot>ApplicationForm.Id</pathToRoot>
            <relatedObjectRole>Parent</relatedObjectRole>
            <targetObjectRelationshipField>ApplicationForm</targetObjectRelationshipField>
        </objectDetail>
        <onbrdDataObjGrpDocCatgMap>
            <documentCategory>Id_Proof</documentCategory>
            <documentType>Aadhaar</documentType>
        </onbrdDataObjGrpDocCatgMap>
        <onbrdDataObjGrpDocCatgMap>
            <documentCategory>Address_Proof</documentCategory>
            <documentType>Passport</documentType>
        </onbrdDataObjGrpDocCatgMap>
        <onbrdDataObjGrpDocCatgMap>
            <documentCategory>Id_Proof</documentCategory>
            <documentType>Passport</documentType>
        </onbrdDataObjGrpDocCatgMap>
        <onbrdDataObjGrpDocCatgMap>
            <documentCategory>Id_Proof</documentCategory>
            <documentType>Pan_Card</documentType>
        </onbrdDataObjGrpDocCatgMap>
        <status>Inactive</status>
    </versionDetail>
</OnboardingDataObjectGroup>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>OnboardingDataObjectGroup</name>
    </types>
    <version>66.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

