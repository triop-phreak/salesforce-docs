---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c567ccc162cf54060bde60f6ef04498390340367bf88d856c52bafb437986a67
title: SheetSize | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/SheetSize.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/SheetSize.html
source_site: help.tableau.com
content_type: documentation
content_hash: 7add1ec27dd4b8ad6c71f258e0c054de9d2163c72bb6d3ee6cab1d3a985bd94e
description: Documentation for Tableau Embedding API
---
- SheetSize

# Interface SheetSize

interface SheetSize {  
    [behavior](#behavior): [SheetSizeBehavior](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/SheetSizeBehavior.html);  
    [maxSize](#maxsize)?: [Size](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Size.html);  
    [minSize](#minsize)?: [Size](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Size.html);  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/SheetInterfaces.ts:13

##### Index

### Properties

[behavior](#behavior) [maxSize?](#maxsize) [minSize?](#minsize)

## Properties

### `Readonly`behavior[](#behavior)

behavior: [SheetSizeBehavior](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/SheetSizeBehavior.html)

The sizing method for a sheet. The value must be one of the following: Automatic, Exactly, Range, AtLeast, and AtMost. Exactly, Range, AtLeast, and AtMost are used in combination with minSize or maxsize.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/SheetInterfaces.ts:18

### `Optional` `Readonly`maxSize[](#maxsize)

maxSize?: [Size](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Size.html)

The maximum size of the sheet. This is only defined when behavior is Exactly, Range or AtMost.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/SheetInterfaces.ts:28

### `Optional` `Readonly`minSize[](#minsize)

minSize?: [Size](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Size.html)

The minimum size of the sheet. This is only defined when behavior is Exactly, Range, or AtLeast.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/SheetInterfaces.ts:23

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[behavior](#behavior)[maxSize](#maxsize)[minSize](#minsize)