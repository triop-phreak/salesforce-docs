---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1199ee1130a855b8866d30fc014ba4dbf019e3d5419963c62c402ddecf42e56c
title: FirstPulseMetricSizeKnownEvent | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/FirstPulseMetricSizeKnownEvent.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/FirstPulseMetricSizeKnownEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: e171ee98e9c3f42f71507cadc277392bdfd1065bb3027107aac63480707851e1
description: Documentation for Tableau Embedding API
---
- FirstPulseMetricSizeKnownEvent

# Interface FirstPulseMetricSizeKnownEvent

Initial event which is triggered as soon as the Pulse Metric size is known

interface FirstPulseMetricSizeKnownEvent {  
    [height](#height): number;  
    [width](#width): number;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:21

##### Index

### Properties

[height](#height) [width](#width)

## Properties

### `Readonly`height[](#height)

height: number

The height in pixels of the Pulse Metric.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:30

### `Readonly`width[](#width)

width: number

The width in pixels of the Pulse Metric.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:25

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[height](#height)[width](#width)