---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0330cacb88fa6f03187d8aae4657e26dd75ae0181c71a4ce571e69c01877b78
title: Code Set Bundle DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-codesetbundledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7518f68bb438b243c62dc489b0c8fd5ceafcb3eb39eb0cbeb18548c72292d608
products:
  - Data 360
---
# Code Set Bundle DMO

## Object Properties

**Object API Name:** `ssot__CodeSetBundle__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CodeSet13Id** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CodeSet6Id** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CodeSet5Id** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CodeSet4Id** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CodeSet3Id** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CodeSet2Id** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CodeSet1Id** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CodeSet15Id** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CodeSet14Id** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CodeSet7Id** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CodeSet9Id** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CodeSet8Id** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CodeSet12Id** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CodeSet11Id** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CodeSet10Id** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CodeSet10Id](#codeset10id)
- [CodeSet11Id](#codeset11id)
- [CodeSet12Id](#codeset12id)
- [CodeSet13Id](#codeset13id)
- [CodeSet14Id](#codeset14id)
- [CodeSet15Id](#codeset15id)
- [CodeSet1Id](#codeset1id)
- [CodeSet2Id](#codeset2id)
- [CodeSet3Id](#codeset3id)
- [CodeSet4Id](#codeset4id)
- [CodeSet5Id](#codeset5id)
- [CodeSet6Id](#codeset6id)
- [CodeSet7Id](#codeset7id)
- [CodeSet8Id](#codeset8id)
- [CodeSet9Id](#codeset9id)
- [CodeSetBundleKeyText](#codesetbundlekeytext)
- [CodeSetBundleType](#codesetbundletype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDeleted](#isdeleted)
- [KQ_CodeSet10Id](#kq_codeset10id)
- [KQ_CodeSet11Id](#kq_codeset11id)
- [KQ_CodeSet12Id](#kq_codeset12id)
- [KQ_CodeSet13Id](#kq_codeset13id)
- [KQ_CodeSet14Id](#kq_codeset14id)
- [KQ_CodeSet15Id](#kq_codeset15id)
- [KQ_CodeSet1Id](#kq_codeset1id)
- [KQ_CodeSet2Id](#kq_codeset2id)
- [KQ_CodeSet3Id](#kq_codeset3id)
- [KQ_CodeSet4Id](#kq_codeset4id)
- [KQ_CodeSet5Id](#kq_codeset5id)
- [KQ_CodeSet6Id](#kq_codeset6id)
- [KQ_CodeSet7Id](#kq_codeset7id)
- [KQ_CodeSet8Id](#kq_codeset8id)
- [KQ_CodeSet9Id](#kq_codeset9id)
- [KQ_Id](#kq_id)
- [Name](#name)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CodeSet10Id

- **Field API Name:** `ssot__CodeSet10Id__c`
- **Data Type:** TEXT
- **Description:** A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet11Id

- **Field API Name:** `ssot__CodeSet11Id__c`
- **Data Type:** TEXT
- **Description:** A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet12Id

- **Field API Name:** `ssot__CodeSet12Id__c`
- **Data Type:** TEXT
- **Description:** A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet13Id

- **Field API Name:** `ssot__CodeSet13Id__c`
- **Data Type:** TEXT
- **Description:** A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet14Id

- **Field API Name:** `ssot__CodeSet14Id__c`
- **Data Type:** TEXT
- **Description:** A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet15Id

- **Field API Name:** `ssot__CodeSet15Id__c`
- **Data Type:** TEXT
- **Description:** A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet1Id

- **Field API Name:** `ssot__CodeSet1Id__c`
- **Data Type:** TEXT
- **Description:** A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet2Id

- **Field API Name:** `ssot__CodeSet2Id__c`
- **Data Type:** TEXT
- **Description:** A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet3Id

- **Field API Name:** `ssot__CodeSet3Id__c`
- **Data Type:** TEXT
- **Description:** A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet4Id

- **Field API Name:** `ssot__CodeSet4Id__c`
- **Data Type:** TEXT
- **Description:** A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet5Id

- **Field API Name:** `ssot__CodeSet5Id__c`
- **Data Type:** TEXT
- **Description:** A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet6Id

- **Field API Name:** `ssot__CodeSet6Id__c`
- **Data Type:** TEXT
- **Description:** A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet7Id

- **Field API Name:** `ssot__CodeSet7Id__c`
- **Data Type:** TEXT
- **Description:** A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet8Id

- **Field API Name:** `ssot__CodeSet8Id__c`
- **Data Type:** TEXT
- **Description:** A code set that represents the conceptual entity represented by the code set bundle.

### CodeSet9Id

- **Field API Name:** `ssot__CodeSet9Id__c`
- **Data Type:** TEXT
- **Description:** A code set that represents the conceptual entity represented by the code set bundle.

### CodeSetBundleKeyText

- **Field API Name:** `ssot__CodeSetBundleKeyText__c`
- **Data Type:** TEXT
- **Description:** A unique key that represents the concept referenced by the bundled code sets. This value is unique, but not case sensitive.

### CodeSetBundleType

- **Field API Name:** `ssot__CodeSetBundleType__c`
- **Data Type:** TEXT
- **Description:** The type of the code set bundle. This field can be used to group together code set bundles of similar types. Add values to this picklist as needed for your business functions.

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
- **Description:** Required. A unique, system-generated identifier for this CodeSetBundle record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsDeleted

- **Field API Name:** `ssot__IsDeleted__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the code set is deleted.

### KQ_CodeSet10Id

- **Field API Name:** `KQ_CodeSet10Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeSet10Id

### KQ_CodeSet11Id

- **Field API Name:** `KQ_CodeSet11Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeSet11Id

### KQ_CodeSet12Id

- **Field API Name:** `KQ_CodeSet12Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeSet12Id

### KQ_CodeSet13Id

- **Field API Name:** `KQ_CodeSet13Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeSet13Id

### KQ_CodeSet14Id

- **Field API Name:** `KQ_CodeSet14Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeSet14Id

### KQ_CodeSet15Id

- **Field API Name:** `KQ_CodeSet15Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeSet15Id

### KQ_CodeSet1Id

- **Field API Name:** `KQ_CodeSet1Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeSet1Id

### KQ_CodeSet2Id

- **Field API Name:** `KQ_CodeSet2Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeSet2Id

### KQ_CodeSet3Id

- **Field API Name:** `KQ_CodeSet3Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeSet3Id

### KQ_CodeSet4Id

- **Field API Name:** `KQ_CodeSet4Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeSet4Id

### KQ_CodeSet5Id

- **Field API Name:** `KQ_CodeSet5Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeSet5Id

### KQ_CodeSet6Id

- **Field API Name:** `KQ_CodeSet6Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeSet6Id

### KQ_CodeSet7Id

- **Field API Name:** `KQ_CodeSet7Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeSet7Id

### KQ_CodeSet8Id

- **Field API Name:** `KQ_CodeSet8Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeSet8Id

### KQ_CodeSet9Id

- **Field API Name:** `KQ_CodeSet9Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeSet9Id

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of conceptual entity referenced by the different code sets grouped together in the bundle.
