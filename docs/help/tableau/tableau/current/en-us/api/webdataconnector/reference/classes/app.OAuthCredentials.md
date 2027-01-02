---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d4acf1a1334f9e468d9a42dcfe838b0fdbec70d587234b054ca588a5f2145e7
title: OAuthCredentials | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/reference/classes/app.OAuthCredentials.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/app.OAuthCredentials.html
source_site: help.tableau.com
content_type: documentation
content_hash: bfe978fca90617b2c98576295e96b2a7d108fdbb0ecb70c92edc53e686e908d8
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/current/api/webdataconnector/en-us/reference/index.html)
- [app](https://help.tableau.com/current/api/webdataconnector/en-us/reference/modules/app.html)
- [OAuthCredentials](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/app.OAuthCredentials.html)

# Class OAuthCredentials

Represents OAuth credentials. includes only access token

#### Hierarchy

- OAuthCredentials

##### Index

### Constructors

[constructor](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/app.OAuthCredentials.html#constructor)

### Properties

[accessToken](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/app.OAuthCredentials.html#accessToken)

### Accessors

[authHeader](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/app.OAuthCredentials.html#authHeader)

## Constructors

### constructor[](#constructor)

- new OAuthCredentials(headers): [OAuthCredentials](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/app.OAuthCredentials.html)[](#constructor.new_OAuthCredentials)
- Create a new instance of OAuthCredentials.
    
    #### Parameters
    
    - ##### headers: undefined | [SecretsType](https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/app.SecretsType.html)
        
        The headers containing OAuth secrets. Only `access-token` will be used from the provided headers
    
    #### Returns [OAuthCredentials](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/app.OAuthCredentials.html)

## Properties

### `Readonly` accessToken[](#accessToken)

accessToken: undefined | string

## Accessors

### authHeader[](#authHeader)

- get authHeader(): [AuthHeader](https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/app.AuthHeader.html)
- Get the authentication header based on the access token.
    
    #### Returns [AuthHeader](https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/app.AuthHeader.html)
    
    The authentication header.

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

### On This Page

- [constructor](#constructor)
- [accessToken](#accessToken)
- [authHeader](#authHeader)

Generated using [TypeDoc](https://typedoc.org/)