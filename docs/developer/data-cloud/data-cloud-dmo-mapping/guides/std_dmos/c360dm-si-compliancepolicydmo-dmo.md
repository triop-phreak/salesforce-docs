---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aedc8907d7b6ce57761b1efd2a8b8c65d6aaa6eeb2c352f5bb5c52743588e9be
title: Compliance Policy DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-compliancepolicydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancepolicydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d3b1d542c766be87f01bf35f3d9f904d06e0b01261d1b34555205a049de4cc0
products:
  - Data 360
---
# Compliance Policy DMO

## Object Properties

**Object API Name:** `ssot__CompliancePolicy__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PolicyRepresentativeId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **PolicyRepresentativeId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentsText](#commentstext)
- [CreatedById](#createdbyid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_PolicyRepresentativeId](#kq_policyrepresentativeid)
- [LastReviewDate](#lastreviewdate)
- [Name](#name)
- [NextReviewDate](#nextreviewdate)
- [OwnerId](#ownerid)
- [OwnerObjectText](#ownerobjecttext)
- [PolicyRepresentativeId](#policyrepresentativeid)
- [PolicyRepresentativeObject](#policyrepresentativeobject)
- [ReferenceDocumentsLinksURL](#referencedocumentslinksurl)
- [ReviewFrequency](#reviewfrequency)
- [Scope](#scope)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentsText

- **Field API Name:** `ssot__CommentsText__c`
- **Data Type:** TEXT
- **Description:** The additional information about the policy.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the policy.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the compliance policy.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this CompliancePolicy record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_PolicyRepresentativeId

- **Field API Name:** `KQ_PolicyRepresentativeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PolicyRepresentativeId

### LastReviewDate

- **Field API Name:** `ssot__LastReviewDate__c`
- **Data Type:** DATEONLY
- **Description:** The last review date of the compliance policy.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the compliance policy.

### NextReviewDate

- **Field API Name:** `ssot__NextReviewDate__c`
- **Data Type:** DATEONLY
- **Description:** The next policy review date.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** Owner of policy. Reference to User or UserGroup.

### OwnerObjectText

- **Field API Name:** `OwnerObjectText__c`
- **Data Type:** TEXT
- **Description:** Owner or owner group of policy. For example, User, UserGroup.

### PolicyRepresentativeId

- **Field API Name:** `ssot__PolicyRepresentativeId__c`
- **Data Type:** TEXT
- **Description:** The user or contact associated with the policy in the organization.

### PolicyRepresentativeObject

- **Field API Name:** `ssot__PolicyRepresentativeObject__c`
- **Data Type:** TEXT
- **Description:** The name of the object which is referred as Policy representative For example, AccountContact, User.

### ReferenceDocumentsLinksURL

- **Field API Name:** `ssot__ReferenceDocumentsLinksURL__c`
- **Data Type:** TEXT
- **Description:** The URLs to the supporting document for the policy.

### ReviewFrequency

- **Field API Name:** `ssot__ReviewFrequency__c`
- **Data Type:** TEXT
- **Description:** The frequency of the compliance policy review.

### Scope

- **Field API Name:** `ssot__Scope__c`
- **Data Type:** TEXT
- **Description:** The areas or domains covered by the compliance policy.
