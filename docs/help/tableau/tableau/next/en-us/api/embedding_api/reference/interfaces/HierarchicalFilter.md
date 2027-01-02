---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8058a4e82ab2c373eecebdc7116ebab23c2b7f4032676f4b05df27ef8974e41c
title: HierarchicalFilter | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/HierarchicalFilter.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/HierarchicalFilter.html
source_site: help.tableau.com
content_type: documentation
content_hash: 2958eae175a3c2d405895d90f25e7af4f58e83123086e857a23ddf3c11b4b3a0
description: Documentation for Tableau Embedding API
---
- HierarchicalFilter

# Interface HierarchicalFilter

A Hierarchical Filter Hierarchical Filters are used when a hierarchical field is used as a filter on a cube database. As an example, assume a hierarchical field in Product, named ByCategory. ByCategory has the following five levels: Family, Category, Subcategory, Brand, Sku.

interface HierarchicalFilter {  
    [appliedValues](#appliedvalues): [HierarchicalFilterDataValue](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/HierarchicalFilterDataValue.html)\[\];  
    [dimensionName](#dimensionname): string;  
    [fieldId](#fieldid): string;  
    [fieldName](#fieldname): string;  
    [filterType](#filtertype): [FilterType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/FilterType.html);  
    [hierarchyCaption](#hierarchycaption): string;  
    [isAllSelected](#isallselected): boolean;  
    [levelDetails](#leveldetails): [HierarchicalLevelDetail](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/HierarchicalLevelDetail.html)\[\];  
    [numberOfLevels](#numberoflevels): number;  
    [worksheetName](#worksheetname): string;  
    [getAppliedWorksheetsAsync](#getappliedworksheetsasync-1)(): Promise<string\[\]\>;  
    [getFieldAsync](#getfieldasync-1)(): Promise<[Field](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Field.html)\>;  
    [setAppliedWorksheetsAsync](#setappliedworksheetsasync-1)(applyToWorksheets: string\[\]): Promise<string\[\]\>;  
}

#### Hierarchy ([View Summary](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/hierarchy.html#HierarchicalFilter))

- [Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html)
    - HierarchicalFilter

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:101

##### Index

### Methods

[getAppliedWorksheetsAsync](#getappliedworksheetsasync) [getFieldAsync](#getfieldasync) [setAppliedWorksheetsAsync](#setappliedworksheetsasync)

### Properties

[appliedValues](#appliedvalues) [dimensionName](#dimensionname) [fieldId](#fieldid) [fieldName](#fieldname) [filterType](#filtertype) [hierarchyCaption](#hierarchycaption) [isAllSelected](#isallselected) [levelDetails](#leveldetails) [numberOfLevels](#numberoflevels) [worksheetName](#worksheetname)

## Methods

### getAppliedWorksheetsAsync[](#getappliedworksheetsasync)

- getAppliedWorksheetsAsync(): Promise<string\[\]\>[](#getappliedworksheetsasync-1)
    
    #### Returns Promise<string\[\]\>
    
    the list of worksheet names that have the filter applied.
    
    Inherited from [Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html).[getAppliedWorksheetsAsync](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html#getappliedworksheetsasync)
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:49

### getFieldAsync[](#getfieldasync)

- getFieldAsync(): Promise<[Field](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Field.html)\>[](#getfieldasync-1)
    
    #### Returns Promise<[Field](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Field.html)\>
    
    a promise containing the field for the filter.
    
    Inherited from [Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html).[getFieldAsync](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html#getfieldasync)
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:43

### setAppliedWorksheetsAsync[](#setappliedworksheetsasync)

- setAppliedWorksheetsAsync(applyToWorksheets: string\[\]): Promise<string\[\]\>[](#setappliedworksheetsasync-1)
    
    Applies the filter to the specified list of worksheets. If the worksheet(s) do not exist or do not contain the field in their data sources, an exception is thrown.
    
    #### Parameters
    
    - applyToWorksheets: string\[\]
        
        list of worksheets to apply the filter on
    
    #### Returns Promise<string\[\]\>
    
    the list of worksheet names that have the filter applied
    
    Inherited from [Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html).[setAppliedWorksheetsAsync](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html#setappliedworksheetsasync)
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:59

## Properties

### `Readonly`appliedValues[](#appliedvalues)

appliedValues: [HierarchicalFilterDataValue](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/HierarchicalFilterDataValue.html)\[\]

#### Returns[](#returns)

A list of values applied to this hierarchical filter.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:131

### `Readonly`dimensionName[](#dimensionname)

dimensionName: string

#### Returns[](#returns-1)

The dimension name associated with the filter. In the ByCategory filter example, this would be 'Product'

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:105

### `Readonly`fieldId[](#fieldid)

fieldId: string

#### Returns[](#returns-2)

The id of the field being filtered.

Inherited from [Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html).[fieldId](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html#fieldid)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:37

### `Readonly`fieldName[](#fieldname)

fieldName: string

#### Returns[](#returns-3)

The name of the field being filtered. Note that this is the caption as shown in the UI, and not the actual database field name.

Inherited from [Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html).[fieldName](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html#fieldname)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:31

### `Readonly`filterType[](#filtertype)

filterType: [FilterType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/FilterType.html)

#### Returns[](#returns-4)

The type of the filter.

Inherited from [Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html).[filterType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html#filtertype)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:25

### `Readonly`hierarchyCaption[](#hierarchycaption)

hierarchyCaption: string

#### Returns[](#returns-5)

The hierarchy caption associated with the filter. In the ByCategory filter example, this would be '\[Product\].\[ByCategory\]'

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:110

### `Readonly`isAllSelected[](#isallselected)

isAllSelected: boolean

#### Returns[](#returns-6)

True if all the values are selected for this filter. When 'All' is selected, appliedValues returns an empty list.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:126

### `Readonly`levelDetails[](#leveldetails)

levelDetails: [HierarchicalLevelDetail](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/HierarchicalLevelDetail.html)\[\]

#### Returns[](#returns-7)

Details about each level in the hierarchical filter.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:120

### `Readonly`numberOfLevels[](#numberoflevels)

numberOfLevels: number

#### Returns[](#returns-8)

The number of levels in the hierarchical filter. In the ByCategory filter example, this would be 5

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:115

### `Readonly`worksheetName[](#worksheetname)

worksheetName: string

#### Returns[](#returns-9)

The parent worksheet.

Inherited from [Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html).[worksheetName](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html#worksheetname)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:20

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Methods

[getAppliedWorksheetsAsync](#getappliedworksheetsasync)[getFieldAsync](#getfieldasync)[setAppliedWorksheetsAsync](#setappliedworksheetsasync)

Properties

[appliedValues](#appliedvalues)[dimensionName](#dimensionname)[fieldId](#fieldid)[fieldName](#fieldname)[filterType](#filtertype)[hierarchyCaption](#hierarchycaption)[isAllSelected](#isallselected)[levelDetails](#leveldetails)[numberOfLevels](#numberoflevels)[worksheetName](#worksheetname)