---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bfe9d9e0b4e83c052f4ea92ad6937d5218311e29ecb00af82c82b703378642b
title: EmssnRdctnCommitment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-emssnrdctncommitment.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-emssnrdctncommitment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc13c2f94bd88f895865a58fb4f901f7a8e6a56b62811355a08502ec2be4a36c
products:
  - Net Zero
---

# EmssnRdctnCommitment

Represents information about a company's commitment to reducing its carbon emissions. This commitment is in line with the Paris Agreement’s goal to achieve a low-carbon future. For example, companies sign the Business Ambition for 1.5°C commitment letter and commit to set emission reduction targets to limit temperature rise to 1.5°C above pre-industrial levels. This object is available in API version 54.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### ApprovalDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The date when the climate body approves the commitment.

### CommitmentLetterId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The commitment letter that was pledged by the company. This is a relationship field.
-   **Relationship Name**: CommitmentLetter
-   **Relationship Type**: Lookup
-   **Refers To**: ContentDocument

### CommitmentProgram

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: The climate commitment program that the company associates itself with.
-   **Possible values**:

    -   `Custom`
    -   `ScienceBasedTargetsInitiative`—Science Based Targets Initiative
    -   `TheClimatePledge`—The Climate Pledge

### CommitmentType

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: The type of climate commitment made by the company. A company committing to 1.5° Celsius emissions reduction target must set targets across all the greenhouse gas scopes in line with 1.5° Celsius emission scenarios. A company committing to a net-zero emissions reduction target must set a long-term science-based target to reach net-zero value chain greenhouse gas emissions by no later than 2050. It must also set interim targets across all the relevant greenhouse gas scopes. The targets must be set in line with the criteria and recommendations of the Science Based Targets initiative.
-   **Possible values**:

    -   `Custom`
    -   `NetZero`—Net Zero
    -   `OnePointFiveDegreeCelsius`—1.5° Celsius
    -   `TwoDegreeCelsius`—2° Celsius
    -   `WellBelowTwoDegreeCelsius`—Well Below 2° Celsius

### CompanyBusinessRegion

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The business region in which the company operates.
-   **Possible values**:

    -   `AMER`
    -   `ANZ`
    -   `APAC`
    -   `Africa`
    -   `Central America`
    -   `Central Asia`
    -   `EMEA`
    -   `Europe`
    -   `LATAM`
    -   `Middle East`
    -   `North America`
    -   `South America`
    -   `Southeast Asia`

### CompanyEmployeeCount

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The total number of employees in the company. The employee count determines whether the company is a small and medium enterprise (SME) or not.

### CompanySector

-   **Type**: multipicklist
-   **Properties**: Filter
-   **Description**: The sector in which the company operates based on the SBTi sector classification.
-   **Possible values**:

    -   `Aerospace and Defense`
    -   `Air Freight Transportation and Logistics`
    -   `Air Transportation - Airlines`
    -   `Air Transportation - Airport Services`
    -   `Automobiles and Components`
    -   `Banks, Diverse Financials, Insurance`
    -   `Building Products`
    -   `Chemicals`
    -   `Construction Materials`
    -   `Construction and Engineering`
    -   `Consumer Durables, Household and Personal Products`
    -   `Containers and Packaging`
    -   `Education Services`
    -   `Electric Utilities and Independent Power Producers and Energy Traders (including fossil, alternative and nuclear energy)`
    -   `Electrical Equipment and Machinery`
    -   `Food Production - Agricultural Production`
    -   `Food Production - Animal Source Food Production`
    -   `Food and Beverage Processing`
    -   `Food and Staples Retailing`
    -   `Forest and Paper Products - Forestry, Timber, Pulp and Paper, Rubber`
    -   `Gas Utilities`
    -   `Ground Transportation - Highways and Railtracks`
    -   `Ground Transportation - Railroads Transportation`
    -   `Ground Transportation - Trucking Transportation`
    -   `Healthcare Equipment and Supplies`
    -   `Healthcare Providers and Services, and Healthcare Technology`
    -   `Homebuilding`
    -   `Hotels, Restaurants and Leisure, and Tourism Services`
    -   `Media`
    -   `Mining - Coal`
    -   `Mining - Iron, Aluminum, Other Metals`
    -   `Mining - Other (Rare Minerals, Precious Metals andGems)`
    -   `NGO`
    -   `Oil and Gas`
    -   `Pharmaceuticals, Biotechnology and Life Sciences`
    -   `Professional Services`
    -   `Public Agencies`
    -   `Real Estate`
    -   `Retailing`
    -   `Semiconductors and Semiconductors Equipment`
    -   `Software and Services`
    -   `Solid Waste Management Utilities`
    -   `Specialized Consumer Services`
    -   `Specialized financial services, consumer finance, insurance brokerage firms`
    -   `Technology Hardware and Equipment`
    -   `Telecommunication Services`
    -   `Textiles, Apparel, Footwear and Luxury Goods`
    -   `Tires`
    -   `Tobacco`
    -   `Trading Companies and Distributors, and Commercial Services and Supplies`
    -   `Water Transportation - Ports and Services`
    -   `Water Transportation - Water Transportation`
    -   `Water Utilities`

### CompanyType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The type of the company.
-   **Possible values**:

    -   `International`
    -   `NGOorNonProfit`—NGO or Non-Profit
    -   `Private`
    -   `Public`
    -   `StateOwned`—State-Owned

### CustomCommitmentProgram

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The climate commitment program that the company associates itself with when the commitment program is Custom.

### CustomCommitmentType

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The type of climate commitment made by the company when the commitment type is Custom.

### IsLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates if the record is locked or not.
-   **Default value**: `false`

### IsSmallandMediumEnterprise

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the company is a small and medium enterprise (SME) or not based on the company’s employee count. A company with fewer than 500 employees is considered a small and medium enterprise (SME).
-   **Default value**: `false`

### IsTargetUsedForForecasting

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether to use the emissions reduction target record related to this commitment record for emissions forecasting.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### MayEdit

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates if the record can be edited or not.
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: The name of the emissions reduction commitment record.

### OwnerId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The ID of the user who owns this record. This is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PrimaryContactId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The primary contact to communicate about the company's climate commitment. This is a relationship field.
-   **Relationship Name**: PrimaryContact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### Status

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: The status of the climate commitment made by the company.
-   **Possible values**:

    -   `Committed`
    -   `InProgress`—In Progress
    -   `InternallyApproved`—Internally Approved
    -   `SubmittedForInternalApproval`—Submitted for Internal Approval
    -   `SubmittedToClimateBody`—Submitted to Climate Body

### TargetSettingDueDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The date by when the company must set their emissions targets after the commitment was approved.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [EmssnRdctnCommitmentFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [EmssnRdctnCommitmentHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [EmssnRdctnCommitmentShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

