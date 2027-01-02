---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ded8ecc561644a0e38c7160ea093bb2c3c343c3f8daef69f1166ef29e88afd77
title: BasicHandlerInput | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/reference/interfaces/handlers.BasicHandlerInput.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.BasicHandlerInput.html
source_site: help.tableau.com
content_type: documentation
content_hash: a6246968e23ee6508048be577212a148f13ea3c419f1cc99a0f8308203ab24a9
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/current/api/webdataconnector/en-us/reference/index.html)
- [handlers](https://help.tableau.com/current/api/webdataconnector/en-us/reference/modules/handlers.html)
- [BasicHandlerInput](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.BasicHandlerInput.html)

# Interface BasicHandlerInput<Data>

The object type sent by the connector app to handlers.

The object is used to perform data extraction.

#### Type Parameters

- #### Data

#### Hierarchy

- BasicHandlerInput
    - [FileBasedHandlerInput](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.FileBasedHandlerInput.html)

##### Index

### Properties

[auth?](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.BasicHandlerInput.html#auth) [data](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.BasicHandlerInput.html#data) [fetcher](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.BasicHandlerInput.html#fetcher) [parser](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.BasicHandlerInput.html#parser)

## Properties

### `Optional` auth[](#auth)

auth?: string

File name of connector authenticator

### data[](#data)

data: Data

Arbitrary data sent to the connector fetcher

### fetcher[](#fetcher)

fetcher: string

File name of connector fetcher

### parser[](#parser)

parser: string

File name of connector parser

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

### On This Page

- [auth](#auth)
- [data](#data)
- [fetcher](#fetcher)
- [parser](#parser)

Generated using [TypeDoc](https://typedoc.org/)