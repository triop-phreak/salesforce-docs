---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b062a56cb9f4cc536f8aff73a29e0022b441aa92db5a76ddc8fc703d81b4106
title: FormattingSheet | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/FormattingSheet.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/FormattingSheet.html
source_site: help.tableau.com
content_type: documentation
content_hash: 6d7202b4a38cbbfb4f6577239bb13e26e0f857acb333901cd0e8f856bff22eb4
description: Documentation for Tableau Embedding API
---
- FormattingSheet

# Interface FormattingSheet

interface FormattingSheet {  
    [classNameKey](#classnamekey): [ClassNameKey](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/ClassNameKey.html);  
    [cssProperties](#cssproperties): CSSProperties;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/WorkbookFormattingInterfaces.ts:24

##### Index

### Properties

[classNameKey](#classnamekey) [cssProperties](#cssproperties)

## Properties

### `Readonly`classNameKey[](#classnamekey)

classNameKey: [ClassNameKey](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/ClassNameKey.html)

#### Returns[](#returns)

Is an object that contains a ClassNameKey which represents a type of formatting in a workbook: WorksheetTitle, Worksheet, Tooltip, StoryTitle, and DashboardTitle.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/WorkbookFormattingInterfaces.ts:30

### `Readonly`cssProperties[](#cssproperties)

cssProperties: CSSProperties

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/WorkbookFormattingInterfaces.ts:31

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[classNameKey](#classnamekey)[cssProperties](#cssproperties)