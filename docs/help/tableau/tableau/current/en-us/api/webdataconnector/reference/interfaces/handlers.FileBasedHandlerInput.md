---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b603259e3de6195133ec25e6e304ebf9e171a1a616068b29ba95d1f0ad37f65e
title: FileBasedHandlerInput | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/reference/interfaces/handlers.FileBasedHandlerInput.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.FileBasedHandlerInput.html
source_site: help.tableau.com
content_type: documentation
content_hash: 86d6ffb083c8689453d359bc2f14181c2edbcb703bf3e17f4c3d3f24b7e74ece
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/current/api/webdataconnector/en-us/reference/index.html)
- [handlers](https://help.tableau.com/current/api/webdataconnector/en-us/reference/modules/handlers.html)
- [FileBasedHandlerInput](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.FileBasedHandlerInput.html)

# Interface FileBasedHandlerInput<Data>

The object type sent by the connector app to handlers for data source with large data.

#### Type Parameters

- #### Data

#### Hierarchy

- [BasicHandlerInput](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.BasicHandlerInput.html)<Data\>
    - FileBasedHandlerInput

##### Index

### Properties

[auth?](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.FileBasedHandlerInput.html#auth) [data](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.FileBasedHandlerInput.html#data) [fetcher](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.FileBasedHandlerInput.html#fetcher) [name](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.FileBasedHandlerInput.html#name) [parser](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.FileBasedHandlerInput.html#parser)

## Properties

### `Optional` auth[](#auth)

auth?: string

File name of connector authenticator

Inherited from [BasicHandlerInput](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.BasicHandlerInput.html).[auth](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.BasicHandlerInput.html#auth)

### data[](#data)

data: Data

Arbitrary data sent to the connector fetcher

Inherited from [BasicHandlerInput](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.BasicHandlerInput.html).[data](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.BasicHandlerInput.html#data)

### fetcher[](#fetcher)

fetcher: string

File name of connector fetcher

Inherited from [BasicHandlerInput](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.BasicHandlerInput.html).[fetcher](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.BasicHandlerInput.html#fetcher)

### name[](#name)

name: string

Identifier of source object, will be used as table name

### parser[](#parser)

parser: [TacoFileParserName](https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/handlers.TacoFileParserName.html)

Built-in parser name

Overrides [BasicHandlerInput](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.BasicHandlerInput.html).[parser](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.BasicHandlerInput.html#parser)

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

### On This Page

- [auth](#auth)
- [data](#data)
- [fetcher](#fetcher)
- [name](#name)
- [parser](#parser)

Generated using [TypeDoc](https://typedoc.org/)