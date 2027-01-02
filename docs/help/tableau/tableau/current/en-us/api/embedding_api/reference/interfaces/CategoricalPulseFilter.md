---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4e49ace22347776ef53739b3189f85ff9840b49f6cd74381184043a2ff2fc26
title: CategoricalPulseFilter | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/CategoricalPulseFilter.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/CategoricalPulseFilter.html
source_site: help.tableau.com
content_type: documentation
content_hash: 2103acbd0ce170dea4123a09f9807f532005f3b83cb5be3dbb37e1d751e714ce
description: Documentation for Tableau Embedding API
---
- CategoricalPulseFilter

# Interface CategoricalPulseFilter

A Pulse Categorical Filter

interface CategoricalPulseFilter {  
    [appliedValues](#appliedvalues): [PulseFieldValueArray](https://help.tableau.com/current/api/embedding_api/en-us/reference/types/PulseFieldValueArray.html);  
    [fieldName](#fieldname): string;  
    [filterType](#filtertype): [FilterType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterType.html);  
    [getDomainAsync](#getdomainasync): (  
        searchTerm?: string,  
        pageSize?: number,  
        nextPageToken?: string,  
        domainType?: [FilterDomainType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterDomainType.html),  
    ) \=> Promise<[PulseCategoricalDomain](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseCategoricalDomain.html)\>;  
    [isAllSelected](#isallselected)?: boolean;  
    [isExcludeMode](#isexcludemode): boolean;  
    [metricId](#metricid): string;  
}

#### Hierarchy ([View Summary](https://help.tableau.com/current/api/embedding_api/en-us/reference/hierarchy.html#CategoricalPulseFilter))

- [PulseFilter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseFilter.html)
    - CategoricalPulseFilter

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/PulseInterfaces.ts:319

##### Index

### Properties

[appliedValues](#appliedvalues) [fieldName](#fieldname) [filterType](#filtertype) [getDomainAsync](#getdomainasync) [isAllSelected?](#isallselected) [isExcludeMode](#isexcludemode) [metricId](#metricid)

## Properties

### `Readonly`appliedValues[](#appliedvalues)

appliedValues: [PulseFieldValueArray](https://help.tableau.com/current/api/embedding_api/en-us/reference/types/PulseFieldValueArray.html)

A list of values applied to this categorical filter. Notice that if the Pulse metric has a definition filter, the current relevant values can be fetched by calling `getDomainAsync(FilterDomainType.Relevant)`.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/PulseInterfaces.ts:325

### fieldName[](#fieldname)

fieldName: string

The name of the field being filtered. Note that this is the caption as shown in the UI, and not the actual database field name.

Inherited from [PulseFilter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseFilter.html).[fieldName](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseFilter.html#fieldname)

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/PulseInterfaces.ts:303

### filterType[](#filtertype)

filterType: [FilterType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterType.html)

The type of the filter.

Inherited from [PulseFilter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseFilter.html).[filterType](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseFilter.html#filtertype)

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/PulseInterfaces.ts:308

### getDomainAsync[](#getdomainasync)

getDomainAsync: (  
    searchTerm?: string,  
    pageSize?: number,  
    nextPageToken?: string,  
    domainType?: [FilterDomainType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterDomainType.html),  
) \=> Promise<[PulseCategoricalDomain](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseCategoricalDomain.html)\>

Gets the domain of a categorical filter.

#### Type declaration

- - (  
            searchTerm?: string,  
            pageSize?: number,  
            nextPageToken?: string,  
            domainType?: [FilterDomainType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterDomainType.html),  
        ): Promise<[PulseCategoricalDomain](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseCategoricalDomain.html)\>
    - #### Parameters
        
        - `Optional`searchTerm: string
            
            The term to search for in the domain.
        - `Optional`pageSize: number
            
            The maximum number of values to return. Ignored when nextPageToken is not provided.
        - `Optional`nextPageToken: string
            
            The next page token returned by Pulse when additional values are available.
        - `Optional`domainType: [FilterDomainType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterDomainType.html)
            
            The domain type of the filter.
        
        #### Returns Promise<[PulseCategoricalDomain](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseCategoricalDomain.html)\>
        
        A promise containing the categorical domain for the filter.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/PulseInterfaces.ts:347

### `Optional` `Readonly`isAllSelected[](#isallselected)

isAllSelected?: boolean

True if all the values are selected for this filter. When 'All' is selected, appliedValues returns an empty list.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/PulseInterfaces.ts:336

### `Readonly`isExcludeMode[](#isexcludemode)

isExcludeMode: boolean

True if this filter is an exclude filter, false if an include filter.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/PulseInterfaces.ts:330

### metricId[](#metricid)

metricId: string

The Pulse metric ID.

Inherited from [PulseFilter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseFilter.html).[metricId](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseFilter.html#metricid)

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/PulseInterfaces.ts:313

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[appliedValues](#appliedvalues)[fieldName](#fieldname)[filterType](#filtertype)[getDomainAsync](#getdomainasync)[isAllSelected](#isallselected)[isExcludeMode](#isexcludemode)[metricId](#metricid)