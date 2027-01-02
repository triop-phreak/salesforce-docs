---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2aec97d3891971b58e720f7cdb2d05a2647cdf843d6390daa41964c8adddd37a
title: PulseInsightDiscoveredEvent | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/PulseInsightDiscoveredEvent.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseInsightDiscoveredEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: 9c72b1adfa1610728bf04bd8e4adbdfce726994a87d87bb950e4ca6d318599c9
description: Documentation for Tableau Embedding API
---
- PulseInsightDiscoveredEvent

# Interface PulseInsightDiscoveredEvent

Event which is triggered when a Pulse Insight is discovered

interface PulseInsightDiscoveredEvent {  
    [characterization](#characterization): string;  
    [id](#id): string;  
    [markup](#markup): string;  
    [question](#question): string;  
    [score](#score): number;  
    [type](#type): string;  
    [version](#version): number;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:231

##### Index

### Properties

[characterization](#characterization) [id](#id) [markup](#markup) [question](#question) [score](#score) [type](#type) [version](#version)

## Properties

### `Readonly`characterization[](#characterization)

characterization: string

The insight characterization

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:240

### `Readonly`id[](#id)

id: string

The insight id

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:235

### `Readonly`markup[](#markup)

markup: string

The HTML markup for the insight

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:245

### `Readonly`question[](#question)

question: string

The insight question asked

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:250

### `Readonly`score[](#score)

score: number

The insight score

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:255

### `Readonly`type[](#type)

type: string

The insight type

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:260

### `Readonly`version[](#version)

version: number

The insight version

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:265

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[characterization](#characterization)[id](#id)[markup](#markup)[question](#question)[score](#score)[type](#type)[version](#version)