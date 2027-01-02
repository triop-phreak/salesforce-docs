---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7c783c76c656f27f3c6dde0c4e2ca850b9df514d5d36ced32d98f49e5e191f3
title: CertificateOfDisposalHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-certificateofdisposalhistory.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-certificateofdisposalhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5221ca9ffd5cd82c3be6d98e0de5ca562c4b17e925b730ae00cc6b29548b1f25
products:
  - Agentforce IT Service
---

# CertificateOfDisposalHistory

Represents the history of changes made to a certificate of disposal. This object is available in API version 67.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### CertificateOfDisposalId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The certificate of disposal associated with the history entry. This field is a relationship field.
-   **Relationship Name**: CertificateOfDisposal
-   **Refers To**: CertificateOfDisposal

### DataType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The data type of the changed field.
-   **Possible values**:

    -   `Address`
    -   `AnyType`
    -   `AutoNumber`
    -   `Base64`
    -   `BitVector`
    -   `Boolean`
    -   `Content`
    -   `Currency`
    -   `DataCategoryGroupReference`
    -   `DateOnly`
    -   `DateTime`
    -   `Division`
    -   `Double`
    -   `DynamicEnum`
    -   `Email`
    -   `EncryptedBase64`
    -   `EncryptedText`
    -   `EntityId`
    -   `EnumOrId`
    -   `ExternalId`
    -   `Fax`
    -   `File`
    -   `HtmlMultiLineText`
    -   `HtmlStringPlusClob`
    -   `InetAddress`
    -   `Json`
    -   `Location`
    -   `MultiEnum`
    -   `MultiLineText`
    -   `Namespace`
    -   `Percent`
    -   `PersonName`
    -   `Phone`
    -   `Raw`
    -   `RecordType`
    -   `SfdcEncryptedText`
    -   `SimpleNamespace`
    -   `StringPlusClob`
    -   `Switchable_PersonName`
    -   `Text`
    -   `TimeOnly`
    -   `Url`
    -   `YearQuarter`

### Field

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: The field that was changed.
-   **Possible values**:

    -   `CertificateName`—Certificate Name
    -   `DisposalAddress`—Disposal Address
    -   `DisposalCity`—City
    -   `DisposalCountry`—Country
    -   `DisposalGeocodeAccuracy`—Geocode Accuracy
    -   `DisposalLatitude`—Latitude
    -   `DisposalLongitude`—Longitude
    -   `DisposalMethod`—Disposal Method
    -   `DisposalPostalCode`—Zip/Postal Code
    -   `DisposalState`—State/Province
    -   `DisposalStreet`—Address
    -   `DisposalType`—Disposal Type
    -   `FileReviewStatus`—File Review Status
    -   `IsFinalCertificate`—Final Certificate
    -   `IssuedDate`—Issued Date
    -   `Owner`—Owner Name
    -   `VerificationDate`—Verification Date
    -   `VerifiedBy`—Verified By
    -   `created`—Created.
    -   `customPersonMerged`—Custom Person Merged
    -   `feedEvent`—Feed event
    -   `individualMerged`—Individual Merged
    -   `locked`—Record locked.
    -   `ownerAccepted`—Owner (Accepted)
    -   `ownerAssignment`—Owner (Assignment)
    -   `unlocked`—Record unlocked.

### NewValue

-   **Type**: anyType
-   **Properties**: Nillable, Sort
-   **Description**: The new value of the changed field.

### OldValue

-   **Type**: anyType
-   **Properties**: Nillable, Sort
-   **Description**: The previous value of the changed field.

