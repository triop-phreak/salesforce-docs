---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d393e36ffa29be1fd130293a105cbee6e0e195a1ea1170ca06943ab4d1cace30
title: EhrDevice__c to CareRegisteredDevice and Asset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm-ehrdevice.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrdevice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77e789d4d4256365a2440166e4b305435bc9a316ca9b11e825c3c625547e2f01
products:
  - Health
---

# EhrDevice__c to CareRegisteredDevice and Asset

Fields in EhrDevice__c map to CareRegisteredDevice and Asset in the Clinical data model.

## Mapping

|Field|Details|Clinical Data Model Field|Notes|
|-----|-------|-------------------------|-----|
|`Contact__c`|A long text description of the contact details for an organization or person who’s responsible for support for the device.|`Asset.​Asset​Serviced​By`|The field in the Clinical data model is a lookup to Account, while the EHR data model field is a text field.|
|`DeviceURL__c`|A long text description of the network address on which the device can be directly contacted.|`​​Asset.​Product​2Id​.Display​Url`|N/A|
|`Expiry__c`|The date and time after which this device is not valid or should not be used.|`Asset.​Usage​End​Date`|N/A|
|`IsRestricted__c`|Indicates whether or not this field has restricted visibility based on sharing rules.|Not supported|N/A|
|`IsVisibleOnPatientCard__c`|Indicates whether or not this field appears on the patient card.|Not supported|N/A|
|`Location255__c`|Where the device is found. Can be a literal location (for example, GPS coordinates), a logical place (for example, “with the patient”), or a coded location. Limit: 255 characters.|Not supported|N/A|
|`Location__c`|A long text description of where the device is found. Can be a literal location (for example, GPS coordinates), a logical place (for example, “with the patient”), or a coded location.|Not supported|N/A|
|`LotNumber__c`|A lot number assigned by the manufacturer.|Not supported|Even though lot number is not supported, the Clinical data model supports serial numbers using the `Asset.​Serial​Number` field.|
|`Manufacturer__c`|The name of the device’s manufacturer.|`​​Asset.​Asset​Provider​By`|The Clinical data model field is a lookup to Account while the EHR data model field is a string field.|
|`Model__c`|An identifier that’s assigned by the manufacturer to identify the product by its type. This number is shared by the all devices that are sold as the same type.|`Asset​.Product​Code`|N/A|
|`Name`|The EHR device ID. Limit: 255 characters.|`​​Care​Registered​Device​​.Name`|ID values are recommended to be stored using the Identifier object.|
|`Owner255__c`|The organization that’s responsible for the provision and maintenance of the device. Limit: 255 characters.|`Asset.​Asset​Serviced​By`|The field in the Clinical data model is a lookup to Account, while the EHR data model field is a text field.|
|`Owner__c`|The long text description of the organization that’s responsible for the provision and maintenance of the device.|`Asset.​Asset​Serviced​By`|The field in the Clinical data model is a lookup to Account, while the EHR data model field is a text field.|
|`Patient__c`|The patient’s name. Lookup to EhrPatient__c.|`Care​Registered​Device​​.PatientId`|The clinical data model field references a Person Account.|
|`SourceSystemId__c`|The ID of the record in the source system.|`Care​Registered​Device​​.Source​System​Identifier`|N/A|
|`SourceSystemModified__c`|The date and time when the record was last modified in the source system.|Not supported|N/A|
|`Type__c`|The type of device.|`​​Care​Registered​Device​.Device​TypeId`|The Clinical data model field is a reference to a code set while the EHR data model field is a string field.|
|`Udi__c`|The United States Food and Drug Administration-mandated Unique Device Identifier (UDI). Use the human-readable information (the content that the user sees, which sometimes differs from the syntax in the barcode). The unique identifier can identify an instance of a device uniquely or just identify the type of the device. The DI part can be extracted from the UDI when required and used to find information about the device through the GUDID.|`Care​Registered​Device​​.Unique​Device​Id1`, `Care​Registered​Device​​.Unique​Device​Id2`, and `Care​Registered​Device​​.Unique​Device​Id3`; `CareRegisteredDevice.UniqueDeviceId1Issuer`, `CareRegisteredDevice.UniqueDeviceId2Issuer`, and `CareRegisteredDevice.UniqueDeviceId3Issuer`|The Clinical data model supports specifying up to 3 UDIs for a device, with the supported metadata types being the device identifier and device issuer.|
|`Version__c`|The version of the device, if the device has multiple releases under the same model, is software, or carries firmware.|Not supported|N/A|

