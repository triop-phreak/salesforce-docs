---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d24071548a407bac3b26e8776960a95b6480df0962585373e3a92aaac7dc871
title: FormattingSheet | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/FormattingSheet.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/FormattingSheet.html
source_site: help.tableau.com
content_type: documentation
content_hash: 8b982e3bc37bb92e5fa3e3fa82bf041ae65593b49bb56b178c5811f170996183
description: Documentation for Tableau Embedding API
---
- FormattingSheet

# Interface FormattingSheet

interface FormattingSheet {  
    [classNameKey](#classnamekey): [ClassNameKey](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/ClassNameKey.html);  
    [cssProperties](#cssproperties): CSSProperties;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/WorkbookFormattingInterfaces.ts:24

##### Index

### Properties

[classNameKey](#classnamekey) [cssProperties](#cssproperties)

## Properties

### `Readonly`classNameKey[](#classnamekey)

classNameKey: [ClassNameKey](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/ClassNameKey.html)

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