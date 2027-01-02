---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e117ef705a350e3732c26a006b4a76ad8a566b7bda23bec00b5b8a0372ab8519
title: PulseFilter | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/PulseFilter.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseFilter.html
source_site: help.tableau.com
content_type: documentation
content_hash: e0c15528e5a9ad965b26b16a36942e2c468a9fbfeb51638a6919f0c92e001b3a
description: Documentation for Tableau Embedding API
---
- PulseFilter

# Interface PulseFilter

An abstract base class for all of the Pulse filter types.

interface PulseFilter {  
    [fieldName](#fieldname): string;  
    [filterType](#filtertype): [FilterType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterType.html);  
    [metricId](#metricid): string;  
}

#### Hierarchy ([View Summary](https://help.tableau.com/current/api/embedding_api/en-us/reference/hierarchy.html#PulseFilter))

- PulseFilter
    - [CategoricalPulseFilter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/CategoricalPulseFilter.html)

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/PulseInterfaces.ts:298

##### Index

### Properties

[fieldName](#fieldname) [filterType](#filtertype) [metricId](#metricid)

## Properties

### fieldName[](#fieldname)

fieldName: string

The name of the field being filtered. Note that this is the caption as shown in the UI, and not the actual database field name.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/PulseInterfaces.ts:303

### filterType[](#filtertype)

filterType: [FilterType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterType.html)

The type of the filter.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/PulseInterfaces.ts:308

### metricId[](#metricid)

metricId: string

The Pulse metric ID.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/PulseInterfaces.ts:313

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[fieldName](#fieldname)[filterType](#filtertype)[metricId](#metricid)