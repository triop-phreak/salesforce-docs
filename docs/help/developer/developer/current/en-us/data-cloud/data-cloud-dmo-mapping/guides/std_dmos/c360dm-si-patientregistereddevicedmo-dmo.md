---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91356898e9639720a04f2447ef2f4afdbea47aa7dd2e139db64db3f79b6eb6fe
title: Patient Registered Device DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-patientregistereddevicedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientregistereddevicedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1017ff3f69e5c17a84d4a4c507957308304db5ef65bfec3fe1059f674c92e1b
products:
  - Data 360
---
# Patient Registered Device DMO

## Object Properties

**Object API Name:** `ssot__PatientRegisteredDevice__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PatientId** has a FOREIGNKEY relationship with the [Patient DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientdmo-dmo.md) `Id` field.
- **DeviceTypeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CareProgramEnrolleeId** has a FOREIGNKEY relationship with the [Care Program Enrollee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramenrolleedmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AssetId](#assetid)
- [CareProgramEnrolleeId](#careprogramenrolleeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceTypeId](#devicetypeid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_AccountId](#kq_accountid)
- [KQ_CareProgramEnrolleeId](#kq_careprogramenrolleeid)
- [KQ_DeviceTypeId](#kq_devicetypeid)
- [KQ_Id](#kq_id)
- [KQ_PatientId](#kq_patientid)
- [Name](#name)
- [NameType](#nametype)
- [PatientId](#patientid)
- [RegistrationDate](#registrationdate)
- [SafetyInformationText](#safetyinformationtext)
- [Status](#status)
- [SupportContactDetailText](#supportcontactdetailtext)
- [UniqueDeviceId1IssuerText](#uniquedeviceid1issuertext)
- [UniqueDeviceId1Text](#uniquedeviceid1text)
- [UniqueDeviceId2IssuerText](#uniquedeviceid2issuertext)
- [UniqueDeviceId2Text](#uniquedeviceid2text)
- [UniqueDeviceId3IssuerText](#uniquedeviceid3issuertext)
- [UniqueDeviceId3Text](#uniquedeviceid3text)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** A person receiving or registered to receive medical treatment.

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** The device registered to the patient.

### CareProgramEnrolleeId

- **Field API Name:** `ssot__CareProgramEnrolleeId__c`
- **Data Type:** TEXT
- **Description:** The ID of the care program enrollee to whom this device is registered.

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

### DeviceTypeId

- **Field API Name:** `ssot__DeviceTypeId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents the type of the device.Examples: Cystoscope, oxygen tent.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PatientRegisteredDevice record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the device registration is active.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_CareProgramEnrolleeId

- **Field API Name:** `KQ_CareProgramEnrolleeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramEnrolleeId

### KQ_DeviceTypeId

- **Field API Name:** `KQ_DeviceTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DeviceTypeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PatientId

- **Field API Name:** `KQ_PatientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the device registered to the p atient.

### NameType

- **Field API Name:** `ssot__NameType__c`
- **Data Type:** TEXT
- **Description:** The type of deviceName. Ex. UDILabelName | UserFriendlyName | PatientReportedName | ManufactureDeviceName | ModelName.

### PatientId

- **Field API Name:** `ssot__PatientId__c`
- **Data Type:** TEXT
- **Description:** A person receiving or registered to receive medical treatment.

### RegistrationDate

- **Field API Name:** `ssot__RegistrationDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this device was registered.

### SafetyInformationText

- **Field API Name:** `ssot__SafetyInformationText__c`
- **Data Type:** TEXT
- **Description:** The health and safety information about with the device.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the patient registered device object record. Ex. Active, Inactive, Malfunctioning.

### SupportContactDetailText

- **Field API Name:** `ssot__SupportContactDetailText__c`
- **Data Type:** TEXT
- **Description:** Contact details of the person or organization that provides support for the device.

### UniqueDeviceId1IssuerText

- **Field API Name:** `ssot__UniqueDeviceId1IssuerText__c`
- **Data Type:** TEXT
- **Description:** The organization that's sued the UDI1 for the device.

### UniqueDeviceId1Text

- **Field API Name:** `ssot__UniqueDeviceId1Text__c`
- **Data Type:** TEXT
- **Description:** Unique device identifier (UDI) assigned to device label or package. It identifies the labeler and the specific version or model of a device. A device may have multiple UDIs since it could have been sold in multiple jurisdictions.

### UniqueDeviceId2IssuerText

- **Field API Name:** `ssot__UniqueDeviceId2IssuerText__c`
- **Data Type:** TEXT
- **Description:** The organization that's sued the UDI2 for the device.

### UniqueDeviceId2Text

- **Field API Name:** `ssot__UniqueDeviceId2Text__c`
- **Data Type:** TEXT
- **Description:** Unique device identifier (UDI) assigned to device label or package. It identifies the labeler and the specific version or model of a device. A device may have multiple UDIs since it could have been sold in multiple jurisdictions.

### UniqueDeviceId3IssuerText

- **Field API Name:** `ssot__UniqueDeviceId3IssuerText__c`
- **Data Type:** TEXT
- **Description:** The organization that's sued the UDI3 for the device.

### UniqueDeviceId3Text

- **Field API Name:** `ssot__UniqueDeviceId3Text__c`
- **Data Type:** TEXT
- **Description:** Unique device identifier (UDI) assigned to device label or package. It identifies the labeler and the specific version or model of a device. A device may have multiple UDIs since it could have been sold in multiple jurisdictions.
