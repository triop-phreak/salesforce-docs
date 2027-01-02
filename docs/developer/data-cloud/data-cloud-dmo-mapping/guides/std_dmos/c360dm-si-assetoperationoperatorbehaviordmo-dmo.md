---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77a440ca2faeacc67917537a8d65ff931f7ae4917127bda5e2ed6017852e252c
title: Asset Operation Operator Behavior DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assetoperationoperatorbehaviordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetoperationoperatorbehaviordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6b38183562e05012b07ef63755607d03b12a489ba8e482f016ed3ee6143869a
products:
  - Data 360
---
# Asset Operation Operator Behavior DMO

## Object Properties

**Object API Name:** `ssot__AssetOperationOperatorBehavior__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AssetOperationId](#assetoperationid)
- [AssetOperationStyle](#assetoperationstyle)
- [AssetParticipantId](#assetparticipantid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsIdle](#isidle)
- [IsSmoking](#issmoking)
- [IsUsingPhone](#isusingphone)
- [KQ_Id](#kq_id)
- [OperationShiftPartCount](#operationshiftpartcount)
- [OperatorId](#operatorid)
- [TelematicsProviderId](#telematicsproviderid)

### AssetOperationId

- **Field API Name:** `ssot__AssetOperationId__c`
- **Data Type:** TEXT
- **Description:** The id of the asset operation.

### AssetOperationStyle

- **Field API Name:** `ssot__AssetOperationStyle__c`
- **Data Type:** TEXT
- **Description:** The operation style of an asset operator.

### AssetParticipantId

- **Field API Name:** `ssot__AssetParticipantId__c`
- **Data Type:** TEXT
- **Description:** The Id of the asset participant who is an asset operator.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssetOperationOperatorBehavior record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsIdle

- **Field API Name:** `ssot__IsIdle__c`
- **Data Type:** TEXT
- **Description:** Whether the asset operator was idle during an operation (true) or not (false).

### IsSmoking

- **Field API Name:** `ssot__IsSmoking__c`
- **Data Type:** TEXT
- **Description:** Whether the asset operator was smoking during an operation (true) or not (false).

### IsUsingPhone

- **Field API Name:** `ssot__IsUsingPhone__c`
- **Data Type:** TEXT
- **Description:** Whether the asset operator was using phone during an operation (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### OperationShiftPartCount

- **Field API Name:** `ssot__OperationShiftPartCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of parts in a single shift of an asset operation.

### OperatorId

- **Field API Name:** `ssot__OperatorId__c`
- **Data Type:** TEXT
- **Description:** The id of the operator who is operating on the asset.

### TelematicsProviderId

- **Field API Name:** `ssot__TelematicsProviderId__c`
- **Data Type:** TEXT
- **Description:** The Id of the telematics data provider.
