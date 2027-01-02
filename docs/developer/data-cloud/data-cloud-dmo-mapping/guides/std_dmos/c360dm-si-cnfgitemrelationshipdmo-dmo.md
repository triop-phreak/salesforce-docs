---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a942e18ae5b5805fbb5cad1e3976a87979a6f768f94efcdb4c72a5d8e29a7b35
title: Cnfg Item Relationship DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-cnfgitemrelationshipdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-cnfgitemrelationshipdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28a7330f6f1a5dfb0c7b2db4b9583fe067df409c7811439a7d973b22b2cbe350
products:
  - Data 360
---
# Cnfg Item Relationship DMO

Represents an association between configuration items. Example for relations would be Runs On, Dependent On, Part Of etc

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CnfgItemRelationship_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ConfigurationItemId** has a FOREIGNKEY relationship with the [Configuration Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-configurationitemdmo-dmo.md) `Id` field.
- **ConfigurationItemTypeId** has a FOREIGNKEY relationship with the [Cnfg Item Type Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-cnfgitemtypedefinitiondmo-dmo.md) `Id` field.
- **HostConfigurationItemId** has a FOREIGNKEY relationship with the [Configuration Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-configurationitemdmo-dmo.md) `Id` field.
- **HostRelatedCnfgItemId** has a FOREIGNKEY relationship with the [Configuration Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-configurationitemdmo-dmo.md) `Id` field.
- **RelatedCnfgItemTypeId** has a FOREIGNKEY relationship with the [Cnfg Item Type Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-cnfgitemtypedefinitiondmo-dmo.md) `Id` field.
- **RelatedConfigurationItemId** has a FOREIGNKEY relationship with the [Configuration Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-configurationitemdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CnfgItemExternalIdentifier](#cnfgitemexternalidentifier)
- [CnfgItemHostName](#cnfgitemhostname)
- [CnfgItemIpAddress](#cnfgitemipaddress)
- [CnfgItemRelationshipName](#cnfgitemrelationshipname)
- [ConfigurationItemId](#configurationitemid)
- [ConfigurationItemPortText](#configurationitemporttext)
- [ConfigurationItemTypeId](#configurationitemtypeid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HostConfigurationItemId](#hostconfigurationitemid)
- [HostRelatedCnfgItemId](#hostrelatedcnfgitemid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsArchived](#isarchived)
- [KQ_ConfigurationItemId](#kq_configurationitemid)
- [KQ_ConfigurationItemTypeId](#kq_configurationitemtypeid)
- [KQ_HostConfigurationItemId](#kq_hostconfigurationitemid)
- [KQ_HostRelatedCnfgItemId](#kq_hostrelatedcnfgitemid)
- [KQ_Id](#kq_id)
- [KQ_RelatedCnfgItemTypeId](#kq_relatedcnfgitemtypeid)
- [KQ_RelatedConfigurationItemId](#kq_relatedconfigurationitemid)
- [LastModifiedDate](#lastmodifieddate)
- [RelatedCnfgItemExternalIdentifier](#relatedcnfgitemexternalidentifier)
- [RelatedCnfgItemHostName](#relatedcnfgitemhostname)
- [RelatedCnfgItemIpAddress](#relatedcnfgitemipaddress)
- [RelatedCnfgItemPortText](#relatedcnfgitemporttext)
- [RelatedCnfgItemTypeId](#relatedcnfgitemtypeid)
- [RelatedConfigurationItemId](#relatedconfigurationitemid)
- [RelationshipTypeDefinitionId](#relationshiptypedefinitionid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CnfgItemExternalIdentifier

- **Field API Name:** `CnfgItemExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the cnfg item external identifier.

### CnfgItemHostName

- **Field API Name:** `CnfgItemHostName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the cnfg item host name.

### CnfgItemIpAddress

- **Field API Name:** `CnfgItemIpAddress__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the cnfg item ip address.

### CnfgItemRelationshipName

- **Field API Name:** `CnfgItemRelationshipName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the cnfg item relationship name.

### ConfigurationItemId

- **Field API Name:** `ConfigurationItemId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ConfigurationItemPortText

- **Field API Name:** `ConfigurationItemPortText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the configuration item port text.

### ConfigurationItemTypeId

- **Field API Name:** `ConfigurationItemTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HostConfigurationItemId

- **Field API Name:** `HostConfigurationItemId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HostRelatedCnfgItemId

- **Field API Name:** `HostRelatedCnfgItemId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsArchived

- **Field API Name:** `IsArchived__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is archived (true) or not (false).

### KQ_ConfigurationItemId

- **Field API Name:** `KQ_ConfigurationItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConfigurationItemId

### KQ_ConfigurationItemTypeId

- **Field API Name:** `KQ_ConfigurationItemTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConfigurationItemTypeId

### KQ_HostConfigurationItemId

- **Field API Name:** `KQ_HostConfigurationItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HostConfigurationItemId

### KQ_HostRelatedCnfgItemId

- **Field API Name:** `KQ_HostRelatedCnfgItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HostRelatedCnfgItemId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedCnfgItemTypeId

- **Field API Name:** `KQ_RelatedCnfgItemTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedCnfgItemTypeId

### KQ_RelatedConfigurationItemId

- **Field API Name:** `KQ_RelatedConfigurationItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedConfigurationItemId

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### RelatedCnfgItemExternalIdentifier

- **Field API Name:** `RelatedCnfgItemExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the related cnfg item external identifier.

### RelatedCnfgItemHostName

- **Field API Name:** `RelatedCnfgItemHostName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the related cnfg item host name.

### RelatedCnfgItemIpAddress

- **Field API Name:** `RelatedCnfgItemIpAddress__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the related cnfg item ip address.

### RelatedCnfgItemPortText

- **Field API Name:** `RelatedCnfgItemPortText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the related cnfg item port text.

### RelatedCnfgItemTypeId

- **Field API Name:** `RelatedCnfgItemTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedConfigurationItemId

- **Field API Name:** `RelatedConfigurationItemId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelationshipTypeDefinitionId

- **Field API Name:** `RelationshipTypeDefinitionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
