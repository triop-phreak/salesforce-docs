---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e373e2a64198b7cdeed3384d2c409f7cbc970ff86395818700da9af949779f61
title: VizQLDataServiceSessionInfo | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/VizQLDataServiceSessionInfo.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/VizQLDataServiceSessionInfo.html
source_site: help.tableau.com
content_type: documentation
content_hash: b95ae9f85faa8e239d0863bf7d95df4e948d16574fd77097d43b1db382b51171
description: Documentation for Tableau Embedding API
---
- VizQLDataServiceSessionInfo

# Interface VizQLDataServiceSessionInfo

Server session information for use with VizQL Data Service.

interface VizQLDataServiceSessionInfo {  
    [globalSessionHeader](#globalsessionheader): string;  
    [vizqlServerSessionId](#vizqlserversessionid): string;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/VizQLDataServiceInterfaces.ts:4

##### Index

### Properties

[globalSessionHeader](#globalsessionheader) [vizqlServerSessionId](#vizqlserversessionid)

## Properties

### `Readonly`globalSessionHeader[](#globalsessionheader)

globalSessionHeader: string

The global session header for use with VizQL Data Service.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/VizQLDataServiceInterfaces.ts:13

### `Readonly`vizqlServerSessionId[](#vizqlserversessionid)

vizqlServerSessionId: string

The VizQL Server session ID for use with VizQL Data Service.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/VizQLDataServiceInterfaces.ts:8

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[globalSessionHeader](#globalsessionheader)[vizqlServerSessionId](#vizqlserversessionid)