---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06bb5e8fe8e23b072e8d2911c4df56504139d5561588d0bbc2cba63fef89341a
title: VizChildElements | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/enums/VizChildElements.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/VizChildElements.html
source_site: help.tableau.com
content_type: documentation
content_hash: b2713e4006dc1edfd4802f641afd9c8a5cadce54621ab5c2ac537a55c0d3862e
description: Documentation for Tableau Embedding API
---
- VizChildElements

# Enumeration VizChildElements

The names of the string constants you can use as child tags for TableauViz and TableauAuthoringViz custom elements.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/VizInterfaces.ts:72

##### Index

### Enumeration Members

[CustomParameter](#customparameter) [IframeStyle](#iframestyle) [VizFilter](#vizfilter) [VizParameter](#vizparameter)

## Enumeration Members

### CustomParameter[](#customparameter)

CustomParameter: "custom-parameter"

Contains a list of custom parameters. Available in both viewing and authoring modes.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/VizInterfaces.ts:86

### IframeStyle[](#iframestyle)

IframeStyle: "iframe-style"

Custom styles applicable to the embedded iframe element itself (not inside it). Available in both viewing and authoring modes.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/VizInterfaces.ts:91

### VizFilter[](#vizfilter)

VizFilter: "viz-filter"

Contains a list of filter parameters. Available only in viewing mode.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/VizInterfaces.ts:76

### VizParameter[](#vizparameter)

VizParameter: "viz-parameter"

Contains a name and value for a parameter. Available only in viewing mode.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/VizInterfaces.ts:81

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Enumeration Members

[CustomParameter](#customparameter)[IframeStyle](#iframestyle)[VizFilter](#vizfilter)[VizParameter](#vizparameter)