---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dca1f4b460266299931517197273959c1f6568b4a78363c0144f13c30f371c9a
title: CategoricalFilter | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/CategoricalFilter.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/CategoricalFilter.html
source_site: help.tableau.com
content_type: documentation
content_hash: ed2684d3b101215babe326d2e9f253165301cd9bb33fb7803d638f5c802fe556
description: Documentation for Tableau Embedding API
---
- CategoricalFilter

# Interface CategoricalFilter

A Categorical Filter

interface CategoricalFilter {  
    [appliedValues](#appliedvalues): [DataValue](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataValue.html)\[\];  
    [fieldId](#fieldid): string;  
    [fieldName](#fieldname): string;  
    [filterType](#filtertype): [FilterType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterType.html);  
    [isAllSelected](#isallselected)?: boolean;  
    [isExcludeMode](#isexcludemode): boolean;  
    [worksheetName](#worksheetname): string;  
    [getAppliedWorksheetsAsync](#getappliedworksheetsasync-1)(): Promise<string\[\]\>;  
    [getDomainAsync](#getdomainasync-1)(domainType?: [FilterDomainType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterDomainType.html)): Promise<[CategoricalDomain](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/CategoricalDomain.html)\>;  
    [getFieldAsync](#getfieldasync-1)(): Promise<[Field](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Field.html)\>;  
    [setAppliedWorksheetsAsync](#setappliedworksheetsasync-1)(applyToWorksheets: string\[\]): Promise<string\[\]\>;  
}

#### Hierarchy ([View Summary](https://help.tableau.com/current/api/embedding_api/en-us/reference/hierarchy.html#CategoricalFilter))

- [Filter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html)
    - CategoricalFilter

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:65

##### Index

### Methods

[getAppliedWorksheetsAsync](#getappliedworksheetsasync) [getDomainAsync](#getdomainasync) [getFieldAsync](#getfieldasync) [setAppliedWorksheetsAsync](#setappliedworksheetsasync)

### Properties

[appliedValues](#appliedvalues) [fieldId](#fieldid) [fieldName](#fieldname) [filterType](#filtertype) [isAllSelected?](#isallselected) [isExcludeMode](#isexcludemode) [worksheetName](#worksheetname)

## Methods

### getAppliedWorksheetsAsync[](#getappliedworksheetsasync)

- getAppliedWorksheetsAsync(): Promise<string\[\]\>[](#getappliedworksheetsasync-1)
    
    #### Returns Promise<string\[\]\>
    
    the list of worksheet names that have the filter applied.
    
    Inherited from [Filter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html).[getAppliedWorksheetsAsync](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html#getappliedworksheetsasync)
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:49

### getDomainAsync[](#getdomainasync)

- getDomainAsync(domainType?: [FilterDomainType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterDomainType.html)): Promise<[CategoricalDomain](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/CategoricalDomain.html)\>[](#getdomainasync-1)
    
    #### Parameters
    
    - `Optional`domainType: [FilterDomainType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterDomainType.html)
    
    #### Returns Promise<[CategoricalDomain](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/CategoricalDomain.html)\>
    
    a promise containing the categorical domain for the filter. Note if a filter contains multiple fields (such as a filter action with multiple fields), the values array in the returned CategoricalDomain ([CategoricalDomain.values](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/CategoricalDomain.html#values)) will be empty. If there are multiple fields in the filter, the results need to be represented by a table, which is not currently supported.
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:91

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

### `Readonly`appliedValues[](#appliedvalues)

appliedValues: [DataValue](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataValue.html)\[\]

#### Returns[](#returns)

A list of values applied to this categorical filter. Notice that if this is a dependent filter, the current relavent values can be fetched by calling `getDomainAsync(tableau.FilterDomainType.Relevant)`.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:78

### `Readonly`fieldId[](#fieldid)

fieldId: string

#### Returns[](#returns-1)

The id of the field being filtered.

Inherited from [Filter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html).[fieldId](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html#fieldid)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:37

### `Readonly`fieldName[](#fieldname)

fieldName: string

#### Returns[](#returns-2)

The name of the field being filtered. Note that this is the caption as shown in the UI, and not the actual database field name.

Inherited from [Filter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html).[fieldName](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html#fieldname)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:31

### `Readonly`filterType[](#filtertype)

filterType: [FilterType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterType.html)

#### Returns[](#returns-3)

The type of the filter.

Inherited from [Filter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html).[filterType](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html#filtertype)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:25

### `Optional` `Readonly`isAllSelected[](#isallselected)

isAllSelected?: boolean

#### Returns[](#returns-4)

True if all the values are selected for this filter. When 'All' is selected, appliedValues returns an empty list.

This field is available in Tableau 2019.2 or later

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:72

### `Readonly`isExcludeMode[](#isexcludemode)

isExcludeMode: boolean

#### Returns[](#returns-5)

True if this filter is an exclude filter, false if an include filter.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:83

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

[appliedValues](#appliedvalues)[fieldId](#fieldid)[fieldName](#fieldname)[filterType](#filtertype)[isAllSelected](#isallselected)[isExcludeMode](#isexcludemode)[worksheetName](#worksheetname)