---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7ee407e5e53fe522f3a949bec03ea104cc4060bd02036e82783e31d8060ab4e
title: StoryPoint | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/StoryPoint.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/StoryPoint.html
source_site: help.tableau.com
content_type: documentation
content_hash: ce6b38baa5ba1b1264a2907b209965732aaaa49f05b311931d1786b3090a3cb7
description: Documentation for Tableau Embedding API
---
- StoryPoint

# Interface StoryPoint

interface StoryPoint {  
    [active](#active): boolean;  
    [caption](#caption): string;  
    [containedSheet](#containedsheet): undefined | [Sheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Sheet.html);  
    [index](#index): number;  
    [parentStory](#parentstory): [Story](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Story.html);  
    [updated](#updated): boolean;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/StoryInterfaces.ts:43

##### Index

### Properties

[active](#active) [caption](#caption) [containedSheet](#containedsheet) [index](#index) [parentStory](#parentstory) [updated](#updated)

## Properties

### `Readonly`active[](#active)

active: boolean

#### Returns[](#returns)

The value indicating whether the story point is the currently active point in the story.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/StoryInterfaces.ts:57

### `Readonly`caption[](#caption)

caption: string

#### Returns[](#returns-1)

The content of the textual description for this story point.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/StoryInterfaces.ts:52

### `Readonly`containedSheet[](#containedsheet)

containedSheet: undefined | [Sheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Sheet.html)

#### Returns[](#returns-2)

The [Sheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Sheet.html) that this story point contains. This will be undefined if the story point does not have a contained sheet.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/StoryInterfaces.ts:67

### `Readonly`index[](#index)

index: number

#### Returns[](#returns-3)

The zero-based index of this story point within the parent [Story](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Story.html).

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/StoryInterfaces.ts:47

### `Readonly`parentStory[](#parentstory)

parentStory: [Story](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Story.html)

#### Returns[](#returns-4)

The [Story](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Story.html) object that contains this story point.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/StoryInterfaces.ts:72

### `Readonly`updated[](#updated)

updated: boolean

#### Returns[](#returns-5)

A boolean value indicating whether the story point is updated. If the value is false that means there are no changes from the last time the story point was “captured”.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/StoryInterfaces.ts:62

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[active](#active)[caption](#caption)[containedSheet](#containedsheet)[index](#index)[parentStory](#parentstory)[updated](#updated)