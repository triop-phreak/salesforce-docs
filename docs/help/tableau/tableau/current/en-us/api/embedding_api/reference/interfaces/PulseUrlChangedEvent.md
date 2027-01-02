---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5bf33bb07f5d608a53e73f35f6cac27167421cf094046dbc5511a785fbe4914
title: PulseUrlChangedEvent | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/PulseUrlChangedEvent.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseUrlChangedEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: fce7da574a39f98d0c087f209de073fd2b4ace569188d13d60a83f6d2be2b184
description: Documentation for Tableau Embedding API
---
- PulseUrlChangedEvent

# Interface PulseUrlChangedEvent

Event which is triggered when Pulse navigates to a new URL inside the embedded iframe

interface PulseUrlChangedEvent {  
    [context](#context): undefined | string;  
    [newUrl](#newurl): string;  
    [oldUrl](#oldurl): string;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:278

##### Index

### Properties

[context](#context) [newUrl](#newurl) [oldUrl](#oldurl)

## Properties

### `Readonly`context[](#context)

context: undefined | string

Additional context that describes why the URL changed e.g. 'session-expired'

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:292

### `Readonly`newUrl[](#newurl)

newUrl: string

The new URL after it changed.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:287

### `Readonly`oldUrl[](#oldurl)

oldUrl: string

The old URL before it changed.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:282

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[context](#context)[newUrl](#newurl)[oldUrl](#oldurl)