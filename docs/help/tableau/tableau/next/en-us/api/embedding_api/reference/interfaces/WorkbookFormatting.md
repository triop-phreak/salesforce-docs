---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1aba9b1aca4b10c9b7b0abd2cc7348ae55ddf1d9bcde616c71113b5b20761e80
title: WorkbookFormatting | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/WorkbookFormatting.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/WorkbookFormatting.html
source_site: help.tableau.com
content_type: documentation
content_hash: ff839515381e0064441b00a7ae7ac2378e4259364dea3abfdb7ec7ebfeda9a7d
description: Documentation for Tableau Embedding API
---
- WorkbookFormatting

# Interface WorkbookFormatting

The Workbook formatting contains an array of Formatting sheets. Each of these sheets can be identified by the ClassNameKey and contains the CSS properties needed to mimic the formatting on your workbook.

interface WorkbookFormatting {  
    [formattingSheets](#formattingsheets): [FormattingSheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/FormattingSheet.html)\[\];  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/WorkbookFormattingInterfaces.ts:16

##### Index

### Properties

[formattingSheets](#formattingsheets)

## Properties

### `Readonly`formattingSheets[](#formattingsheets)

formattingSheets: [FormattingSheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/FormattingSheet.html)\[\]

#### Returns[](#returns)

An array of formatting sheets that contain the css properties for a tableau workbook.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/WorkbookFormattingInterfaces.ts:21

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[formattingSheets](#formattingsheets)