---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a38a84a31e35f030af3853a0211d6e0230df41801859f4cf6e458b65f66dabbd
title: VizSize | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/VizSize.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/VizSize.html
source_site: help.tableau.com
content_type: documentation
content_hash: bf174f28d55ecbc4d69399bab2510878d85a2f41663accc6918014da9c4e4faa
description: Documentation for Tableau Embedding API
---
- VizSize

# Interface VizSize

interface VizSize {  
    [chromeHeight](#chromeheight): number;  
    [sheetSize](#sheetsize): [SheetSize](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/SheetSize.html);  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/VizInterfaces.ts:421

##### Index

### Properties

[chromeHeight](#chromeheight) [sheetSize](#sheetsize)

## Properties

### `Readonly`chromeHeight[](#chromeheight)

chromeHeight: number

Gets the height of the Tableau UI elements (the chrome) surrounding the view.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/VizInterfaces.ts:430

### `Readonly`sheetSize[](#sheetsize)

sheetSize: [SheetSize](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/SheetSize.html)

Gets the sheetSize record for the current sheet

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/VizInterfaces.ts:425

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[chromeHeight](#chromeheight)[sheetSize](#sheetsize)