---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 726ab15e0fdc2381159911ea06d45f033345a3dfc3794606c5b3c6452209d2e7
title: Party Promotion Usage DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partypromotionusagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partypromotionusagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efec3cf3dd22c8471fa846cb6f79391e034cdadf4a44cb9053c09f4b3460f9b4
products:
  - Data 360
---
# Party Promotion Usage DMO

## Object Properties

**Object API Name:** `ssot__PartyPromotionUsage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EnrollmentOfferId** has a FOREIGNKEY relationship with the [Offer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offerdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnrollmentDateTime](#enrollmentdatetime)
- [EnrollmentExpirationDateTime](#enrollmentexpirationdatetime)
- [EnrollmentOfferId](#enrollmentofferid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsPartyEnrolledIndicator](#ispartyenrolledindicator)
- [IssuedVoucherCount](#issuedvouchercount)
- [KQ_EnrollmentOfferId](#kq_enrollmentofferid)
- [KQ_Id](#kq_id)
- [OrderCount](#ordercount)
- [PointsCreditedNumber](#pointscreditednumber)
- [PromotionId](#promotionid)
- [RelatedPartyId](#relatedpartyid)
- [RelatedPartyObject](#relatedpartyobject)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EnrollmentDateTime

- **Field API Name:** `EnrollmentDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time at which the customer enrolled in the promotion.

### EnrollmentExpirationDateTime

- **Field API Name:** `EnrollmentExpirationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time until which the customer stays enrolled in the promotion.

### EnrollmentOfferId

- **Field API Name:** `EnrollmentOfferId__c`
- **Data Type:** TEXT
- **Description:** The offer through which the customer enrolled in the promotion.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsPartyEnrolledIndicator

- **Field API Name:** `IsPartyEnrolledIndicator__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the customer is enrolled in the promotion or not.

### IssuedVoucherCount

- **Field API Name:** `ssot__IssuedVoucherCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of vouchers issued by the promotion to the contact.

### KQ_EnrollmentOfferId

- **Field API Name:** `KQ_EnrollmentOfferId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EnrollmentOfferId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### OrderCount

- **Field API Name:** `ssot__OrderCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of orders with the applied promotion for the contact.

### PointsCreditedNumber

- **Field API Name:** `ssot__PointsCreditedNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of points credited to the contact for the promotion.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** The promotion associated with the contact.

### RelatedPartyId

- **Field API Name:** `ssot__RelatedPartyId__c`
- **Data Type:** TEXT
- **Description:** The party associated with the promotion.

### RelatedPartyObject

- **Field API Name:** `ssot__RelatedPartyObject__c`
- **Data Type:** TEXT
- **Description:** The type of party object associated with the promotion.
