---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7d45532f34c196631177dca2baccd0923cbd839bd8d87f773ad671dd66bc80c
title: DataFormat | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/types/DataFormat.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/types/DataFormat.html
source_site: help.tableau.com
content_type: documentation
content_hash: 1cbdabda90beaa466c93012d2f3a0e8dd73e6647b370aa7270ebc5fcb7a3161e
description: Documentation for Tableau Embedding API
---
- DataFormat

# Type Alias DataFormat

type DataFormat \= {  
    [axisOptions](#axisoptions)?: [DataFormattingOptions](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataFormattingOptions.html);  
    [defaultOptions](#defaultoptions): [DataFormattingOptions](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataFormattingOptions.html);  
    [subtotalsOptions](#subtotalsoptions)?: [DataFormattingOptions](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataFormattingOptions.html);  
    [totalsOptions](#totalsoptions)?: [DataFormattingOptions](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataFormattingOptions.html);  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/DataSourceInterfaces.ts:402

##### Index

### Properties

[axisOptions?](#axisoptions) [defaultOptions](#defaultoptions) [subtotalsOptions?](#subtotalsoptions) [totalsOptions?](#totalsoptions)

## Properties

### `Optional`axisOptions[](#axisoptions)

axisOptions?: [DataFormattingOptions](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataFormattingOptions.html)

#### Returns[](#returns)

Formatting oprions for the field's axis.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/DataSourceInterfaces.ts:418

### defaultOptions[](#defaultoptions)

defaultOptions: [DataFormattingOptions](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataFormattingOptions.html)

#### Returns[](#returns-1)

The default formatting options for each mark.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/DataSourceInterfaces.ts:406

### `Optional`subtotalsOptions[](#subtotalsoptions)

subtotalsOptions?: [DataFormattingOptions](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataFormattingOptions.html)

#### Returns[](#returns-2)

The subtotals formatting options for a group of marks.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/DataSourceInterfaces.ts:410

### `Optional`totalsOptions[](#totalsoptions)

totalsOptions?: [DataFormattingOptions](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataFormattingOptions.html)

#### Returns[](#returns-3)

The totals formatting options for all marks.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/DataSourceInterfaces.ts:414

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[axisOptions](#axisoptions)[defaultOptions](#defaultoptions)[subtotalsOptions](#subtotalsoptions)[totalsOptions](#totalsoptions)