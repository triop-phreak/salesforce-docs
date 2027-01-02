---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc1716bf0c359ce2dd7124cc62732dee4d037b84b752faec1263f19188b5c52a
title: DataFormat | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/types/DataFormat.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/types/DataFormat.html
source_site: help.tableau.com
content_type: documentation
content_hash: 07902c69d4eedf6184de1bc5b18f1e98c0496917f1c01344ea6e7fe898eef7a2
description: Documentation for Tableau Embedding API
---
- DataFormat

# Type Alias DataFormat

type DataFormat \= {  
    [axisOptions](#axisoptions)?: [DataFormattingOptions](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataFormattingOptions.html);  
    [defaultOptions](#defaultoptions): [DataFormattingOptions](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataFormattingOptions.html);  
    [subtotalsOptions](#subtotalsoptions)?: [DataFormattingOptions](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataFormattingOptions.html);  
    [totalsOptions](#totalsoptions)?: [DataFormattingOptions](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataFormattingOptions.html);  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/DataSourceInterfaces.ts:402

##### Index

### Properties

[axisOptions?](#axisoptions) [defaultOptions](#defaultoptions) [subtotalsOptions?](#subtotalsoptions) [totalsOptions?](#totalsoptions)

## Properties

### `Optional`axisOptions[](#axisoptions)

axisOptions?: [DataFormattingOptions](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataFormattingOptions.html)

#### Returns[](#returns)

Formatting oprions for the field's axis.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/DataSourceInterfaces.ts:418

### defaultOptions[](#defaultoptions)

defaultOptions: [DataFormattingOptions](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataFormattingOptions.html)

#### Returns[](#returns-1)

The default formatting options for each mark.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/DataSourceInterfaces.ts:406

### `Optional`subtotalsOptions[](#subtotalsoptions)

subtotalsOptions?: [DataFormattingOptions](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataFormattingOptions.html)

#### Returns[](#returns-2)

The subtotals formatting options for a group of marks.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/DataSourceInterfaces.ts:410

### `Optional`totalsOptions[](#totalsoptions)

totalsOptions?: [DataFormattingOptions](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataFormattingOptions.html)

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