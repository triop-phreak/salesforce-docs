---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e14017e29cf0292945a791f1c7027b811d7f448bcccdc058b9527ffaa6d07f8
title: VizSize | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/VizSize.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/VizSize.html
source_site: help.tableau.com
content_type: documentation
content_hash: 9d471d85f8cb6726f11a1ae95b20a82c683f77632b5167733660a883e4b65ae3
description: Documentation for Tableau Embedding API
---
- VizSize

# Interface VizSize

interface VizSize {  
    [chromeHeight](#chromeheight): number;  
    [sheetSize](#sheetsize): [SheetSize](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/SheetSize.html);  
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

sheetSize: [SheetSize](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/SheetSize.html)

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