---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1aa1ab06b93f394131c0e22a5ea7196ee91ed3a2292311ac6a7e44a4344e2e6
title: Insurance Policy Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-insurancepolicyparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancepolicyparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2d72c2208be406f3b0514e98e8a3f52d7ec7d2ef0e99061a56d613784be200c
products:
  - Data 360
---
# Insurance Policy Participant DMO

## Object Properties

**Object API Name:** `ssot__InsurancePolicyParticipant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveDateTime](#effectivedatetime)
- [ExpirationDateTime](#expirationdatetime)
- [Id](#id)
- [InsurancePolicyId](#insurancepolicyid)
- [InsurancePolicyParticipantRole](#insurancepolicyparticipantrole)
- [InternalOrganizationId](#internalorganizationid)
- [IsActiveParticipant](#isactiveparticipant)
- [IsMinorBeneficiary](#isminorbeneficiary)
- [IsPolicyholder](#ispolicyholder)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ParticipantId](#participantid)
- [ParticipantObject](#participantobject)
- [ProductId](#productid)
- [SharePercent](#sharepercent)
- [StandardFeeAmount](#standardfeeamount)
- [StandardPremiumAmount](#standardpremiumamount)
- [StandardTaxAmount](#standardtaxamount)
- [TermFeeAmount](#termfeeamount)
- [TermPremiumAmount](#termpremiumamount)
- [TermTaxAmount](#termtaxamount)
- [TotalStandardAmount](#totalstandardamount)
- [TotalTermAmount](#totaltermamount)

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

### EffectiveDateTime

- **Field API Name:** `ssot__EffectiveDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date from which the participant is active on the policy.

### ExpirationDateTime

- **Field API Name:** `ssot__ExpirationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date from which the participant is inactive on the policy.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this InsurancePolicyParticipant record. Maximum size is 15 characters.

### InsurancePolicyId

- **Field API Name:** `ssot__InsurancePolicyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Insurance Policy.

### InsurancePolicyParticipantRole

- **Field API Name:** `ssot__InsurancePolicyParticipantRole__c`
- **Data Type:** TEXT
- **Description:** The role played by the participant.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActiveParticipant

- **Field API Name:** `ssot__IsActiveParticipant__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the participant is an active participant on the policy. The default value is False.

### IsMinorBeneficiary

- **Field API Name:** `ssot__IsMinorBeneficiary__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the nominee is a minor. The default value is False.

### IsPolicyholder

- **Field API Name:** `ssot__IsPolicyholder__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this client owns the policy or is just a participant on the policy.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Insurance Policy Participant.

### ParticipantId

- **Field API Name:** `ssot__ParticipantId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related participant. For example, Account, AccountContact.

### ParticipantObject

- **Field API Name:** `ssot__ParticipantObject__c`
- **Data Type:** TEXT
- **Description:** Name of the related participant object. For example, Account, AccountContact.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related product.

### SharePercent

- **Field API Name:** `ssot__SharePercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the total benefits that goes to the nominee.

### StandardFeeAmount

- **Field API Name:** `ssot__StandardFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected fee for the policy over the policy period.

### StandardPremiumAmount

- **Field API Name:** `ssot__StandardPremiumAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected premium for the policy over the policy period.

### StandardTaxAmount

- **Field API Name:** `ssot__StandardTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected tax on the policy over the policy period.

### TermFeeAmount

- **Field API Name:** `ssot__TermFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected fee for the policy over the policy period, prorated based on the policy's effective dates.

### TermPremiumAmount

- **Field API Name:** `ssot__TermPremiumAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected premium for the policy over the policy period, prorated based on the policy's effective dates.

### TermTaxAmount

- **Field API Name:** `ssot__TermTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected tax on the policy over the policy period, prorated based on the policy's effective dates.

### TotalStandardAmount

- **Field API Name:** `ssot__TotalStandardAmount__c`
- **Data Type:** DOUBLE
- **Description:** The sum of the expected premium, fee, and tax for the policy over the policy period.

### TotalTermAmount

- **Field API Name:** `ssot__TotalTermAmount__c`
- **Data Type:** DOUBLE
- **Description:** The sum of the expected premium, tax, and fee for the policy over the policy period, prorated based on the policy's effective dates.
