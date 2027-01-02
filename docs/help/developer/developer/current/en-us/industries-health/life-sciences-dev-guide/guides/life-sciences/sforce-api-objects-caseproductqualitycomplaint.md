---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a28e9fb2ad74cf5020be2e1fa6ab8d485e93288a5073e32ba55b8801be5dd65
title: CaseProductQualityComplaint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-caseproductqualitycomplaint.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-caseproductqualitycomplaint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 428792133a6852d881b0bb3e7d8c8e5b932e1c07ba8884ae799621871348d54e
products:
  - Life Sciences
---

# CaseProductQualityComplaint

Represents a complaint reported against a product's quality via a case. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AffectedProductQuantity

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Represents the reported number or quantity of product units believed to be affected by the quality issue.

### CaseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the case through which the product quality complaint was received or documented.

  This field is a relationship field.

- **Relationship Name**: Case
- **Refers To**: Case

### ClosedDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Represents the date and time when the complaint was closed.

### ComplainantAccountId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Represents the account who reported the complaint.

  This field is a relationship field.

- **Relationship Name**: ComplainantAccount
- **Refers To**: Account

### ComplainantAddress

- **Type**: address
- **Properties**: Filter, Nillable
- **Description**: Represents the complainant's address.

### ComplainantAddressLine1

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the first line of the complainant's address.

### ComplainantAddressLine2

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the second line of the complainant's address.

### ComplainantCity

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the city in the complainant's address.

### ComplainantContactId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Represents the contact who reported the complaint.

  This field is a relationship field.

- **Relationship Name**: ComplainantContact
- **Refers To**: Contact

### ComplainantCountry

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the country in the complainant's address.
- **Possible values**:

  

### ComplainantEmail

- **Type**: email
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the email address provided by the complainant.

### ComplainantFax

- **Type**: phone
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the fax number provided by the complainant.

### ComplainantFirstName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the first name of the complainant.

### ComplainantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the person or organization that reported the product quality complaint. The complainant can differ from the patient or product user.

  This field is a relationship field.

- **Relationship Name**: Complainant
- **Refers To**: Individual

### ComplainantLastName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the last name of the complainant.

### ComplainantMiddleName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the middle name of the complainant.

### ComplainantPhone

- **Type**: phone
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the phone number provided by the complainant.

### ComplainantPostalCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the postal code in the complainant's address.

### ComplainantState

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the state, province, or other administrative area in the complainant's address.

### ComplainantSuffix

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the name suffix of the complainant.

### ComplainantType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the category of person or organization that reported the complaint.
- **Possible values**:

  

### ComplaintCategoryCodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the code that identifies the category of the product quality issue.

  This field is a relationship field.

- **Relationship Name**: ComplaintCategoryCode
- **Refers To**: ComplaintCategoryCode

### ComplaintCodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the code that identifies the specific product quality issue.

  This field is a relationship field.

- **Relationship Name**: ComplaintCode
- **Refers To**: ComplaintCode

### ComplaintReportDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the date when the product quality issue was reported.

### DetailedComplaint

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Represents a detailed description of the reported product quality issue, including the observed condition, expected condition, discovery details, and relevant circumstances.

### HasConsentToContact

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Represents whether the complainant permits the company to contact them about the complaint.

### HasRequestedRemedy

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Represents whether the complainant requested a credit, refund, replacement, reimbursement, or other commercial remedy.

### InquiryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the inquiry associated with the product quality complaint.

  This field is a relationship field.

- **Relationship Name**: Inquiry
- **Refers To**: Inquiry

### InquiryQuestionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the inquiry question associated with the product quality complaint.

  This field is a relationship field.

- **Relationship Name**: InquiryQuestion
- **Refers To**: InquiryQuestion

### IsComplainantAnonymous

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Represents whether the complainant didn't provide identifying information or requested that their identity not be recorded.

### IsComplaintOnLegalHold

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Represents whether the complaint and related information must be preserved and excluded from standard deletion or disposal processes because of a legal, regulatory, investigation, or litigation hold.

### IsProductSampleAvailable

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Represents whether the affected product, packaging, label, device, or another physical sample is available for collection, return, examination, or testing.

### Name

- **Type**: string
- **Properties**: Defaulted on create, Filter, idLookup, Sort
- **Description**: System-generated unique identifier for the product quality complaint (record Name field).

### OpenedDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Represents the date and time when the complaint was opened.

### ProductExpirationDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the expiration date displayed on the affected product, label, container, or packaging.

### ProductFormulation

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the reported formulation, dosage form, presentation, or other distinguishing configuration of the affected product.

### ProductionBatchId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the production batch or lot associated with the affected product.

  This field is a relationship field.

- **Relationship Name**: ProductionBatch
- **Refers To**: ProductionBatch

### ProductionBatchNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the batch number displayed on the affected product, label, container, or packaging. The value is stored exactly as reported.

### ProductStrength

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the reported strength or concentration of the affected product, such as 20 mg, 100 mg/mL, or 0.5%.

### ReportedComplaint

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Represents the complainant's statement, recorded verbatim or as closely as possible without interpretation, normalization, or conclusions.

### ReportedLifeSciMarketableProductId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Represents the Life Sciences marketable product derived from the selected product.

  This field is a relationship field.

- **Relationship Name**: ReportedLifeSciMarketableProduct
- **Refers To**: LifeSciMarketableProduct

### ReportedProductId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Represents the product associated with the complaint.

  This field is a relationship field.

- **Relationship Name**: ReportedProduct
- **Refers To**: Product2

### ReportedProductName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the product name reported in the complaint.

### ReportedProductReferenceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the product associated with the complaint.

  This field is a polymorphic relationship field.

- **Relationship Name**: ReportedProductReference
- **Refers To**: LifeSciMarketableProduct, Product2

### SourceOrganizationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the account for the pharmacy, wholesaler, distributor, or other supply chain organization from which the affected product was obtained.

  This field is a relationship field.

- **Relationship Name**: SourceOrganization
- **Refers To**: Account

### SourceOrganizationName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the name of the source organization that reported the product when no matching account is available.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the current lifecycle status of the product quality complaint.
- **Possible values**:

  

### SubmissionNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the complaint identifier assigned by the external quality system.

### SubmittedDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Represents the date and time when the complaint was formally submitted for processing or transferred to the responsible quality organization or downstream system.
