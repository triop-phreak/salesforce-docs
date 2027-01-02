---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24d903a709b625d90d64d0721287f4da28cb4dc84e062353622f7ec03d96279e
title: RangeFilter | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/RangeFilter.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/RangeFilter.html
source_site: help.tableau.com
content_type: documentation
content_hash: 41afd07f01935bbe7d7d0e059315610c0d73c0dbbcb03babd195665a074aa880
description: Documentation for Tableau Embedding API
---
- RangeFilter

# Interface RangeFilter

A Range Filter

interface RangeFilter {  
    [fieldId](#fieldid): string;  
    [fieldName](#fieldname): string;  
    [filterType](#filtertype): [FilterType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterType.html);  
    [includeNullValues](#includenullvalues): boolean;  
    [maxValue](#maxvalue): [DataValue](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataValue.html);  
    [minValue](#minvalue): [DataValue](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataValue.html);  
    [worksheetName](#worksheetname): string;  
    [getAppliedWorksheetsAsync](#getappliedworksheetsasync-1)(): Promise<string\[\]\>;  
    [getDomainAsync](#getdomainasync-1)(domainType?: [FilterDomainType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterDomainType.html)): Promise<[RangeDomain](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/RangeDomain.html)\>;  
    [getFieldAsync](#getfieldasync-1)(): Promise<[Field](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Field.html)\>;  
    [setAppliedWorksheetsAsync](#setappliedworksheetsasync-1)(applyToWorksheets: string\[\]): Promise<string\[\]\>;  
}

#### Hierarchy ([View Summary](https://help.tableau.com/current/api/embedding_api/en-us/reference/hierarchy.html#RangeFilter))

- [Filter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html)
    - RangeFilter

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:137

##### Index

### Methods

[getAppliedWorksheetsAsync](#getappliedworksheetsasync) [getDomainAsync](#getdomainasync) [getFieldAsync](#getfieldasync) [setAppliedWorksheetsAsync](#setappliedworksheetsasync)

### Properties

[fieldId](#fieldid) [fieldName](#fieldname) [filterType](#filtertype) [includeNullValues](#includenullvalues) [maxValue](#maxvalue) [minValue](#minvalue) [worksheetName](#worksheetname)

## Methods

### getAppliedWorksheetsAsync[](#getappliedworksheetsasync)

- getAppliedWorksheetsAsync(): Promise<string\[\]\>[](#getappliedworksheetsasync-1)
    
    #### Returns Promise<string\[\]\>
    
    the list of worksheet names that have the filter applied.
    
    Inherited from [Filter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html).[getAppliedWorksheetsAsync](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html#getappliedworksheetsasync)
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:49

### getDomainAsync[](#getdomainasync)

- getDomainAsync(domainType?: [FilterDomainType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterDomainType.html)): Promise<[RangeDomain](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/RangeDomain.html)\>[](#getdomainasync-1)
    
    #### Parameters
    
    - `Optional`domainType: [FilterDomainType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterDomainType.html)
        
        the domain type, defaults to relevant
    
    #### Returns Promise<[RangeDomain](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/RangeDomain.html)\>
    
    a promise containing the domain for the range filter
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:157

### getFieldAsync[](#getfieldasync)

- getFieldAsync(): Promise<[Field](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Field.html)\>[](#getfieldasync-1)
    
    #### Returns Promise<[Field](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Field.html)\>
    
    a promise containing the field for the filter.
    
    Inherited from [Filter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html).[getFieldAsync](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html#getfieldasync)
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:43

### setAppliedWorksheetsAsync[](#setappliedworksheetsasync)

- setAppliedWorksheetsAsync(applyToWorksheets: string\[\]): Promise<string\[\]\>[](#setappliedworksheetsasync-1)
    
    Applies the filter to the specified list of worksheets. If the worksheet(s) do not exist or do not contain the field in their data sources, an exception is thrown.
    
    #### Parameters
    
    - applyToWorksheets: string\[\]
        
        list of worksheets to apply the filter on
    
    #### Returns Promise<string\[\]\>
    
    the list of worksheet names that have the filter applied
    
    Inherited from [Filter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html).[setAppliedWorksheetsAsync](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html#setappliedworksheetsasync)
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:59

## Properties

### `Readonly`fieldId[](#fieldid)

fieldId: string

#### Returns[](#returns)

The id of the field being filtered.

Inherited from [Filter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html).[fieldId](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html#fieldid)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:37

### `Readonly`fieldName[](#fieldname)

fieldName: string

#### Returns[](#returns-1)

The name of the field being filtered. Note that this is the caption as shown in the UI, and not the actual database field name.

Inherited from [Filter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html).[fieldName](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html#fieldname)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:31

### `Readonly`filterType[](#filtertype)

filterType: [FilterType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterType.html)

#### Returns[](#returns-2)

The type of the filter.

Inherited from [Filter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html).[filterType](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html#filtertype)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:25

### `Readonly`includeNullValues[](#includenullvalues)

includeNullValues: boolean

#### Returns[](#returns-3)

True if null values are included in the filter, false otherwise.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:151

### `Readonly`maxValue[](#maxvalue)

maxValue: [DataValue](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataValue.html)

#### Returns[](#returns-4)

Maximum value, inclusive, applied to the filter.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:146

### `Readonly`minValue[](#minvalue)

minValue: [DataValue](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataValue.html)

#### Returns[](#returns-5)

Minimum value, inclusive, applied to the filter.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:141

### `Readonly`worksheetName[](#worksheetname)

worksheetName: string

#### Returns[](#returns-6)

The parent worksheet.

Inherited from [Filter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html).[worksheetName](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html#worksheetname)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:20

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Methods

[getAppliedWorksheetsAsync](#getappliedworksheetsasync)[getDomainAsync](#getdomainasync)[getFieldAsync](#getfieldasync)[setAppliedWorksheetsAsync](#setappliedworksheetsasync)

Properties

[fieldId](#fieldid)[fieldName](#fieldname)[filterType](#filtertype)[includeNullValues](#includenullvalues)[maxValue](#maxvalue)[minValue](#minvalue)[worksheetName](#worksheetname)