---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 944784310bb8b7c2a71e35223689c7bdc23b5e438468b2dad9cdab879cf5d738
title: ForceClient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-forceclient.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-forceclient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0422edd18610ddf18c4027bc08cffa866f73282e10c88c3baaa192f1b75c9573
products:
  - Loyalty Management
---

# ForceClient

Create authentication network requests by using the ForceClient class. ForceClient uses ForceAuthenticator, which is a protocol that defines the required methods to handle access tokens in Salesforce API.

Use this signature to define the ForceClient class.


```java
public class ForceClient
```

## Define Authentication

Handle the authentication process and encapsulate the logic to obtain and refresh the access token. Use this resource and signature to define the auth variable.


```java
auth
```


```java
public var auth: ForceAuthenticator
```

## Define the Network Manager

Make HTTP requests to the Salesforce server and manage the responses. Use this resource and signature to define the forceNetworkManager variable.

`ForceNetworkManager`


```java
public var forceNetworkManager: NetworkManagerProtocol
```

## Create an Instance from Force Authenticator

Create an instance from the ForceAuthenticator, and defines the required methods to handle access tokens in Salesforce API. Use this resource and signature to define the public initializer for the ForceClient class.

`init(auth:forceNetworkManager:)`


```java
public init(auth: ForceAuthenticator, forceNetworkManager: NetworkManagerProtocol = NetworkManager.shared
```

Use the parameters in this table to define an authentication instance.

|Parameters|Description|
|----------|-----------|
|`auth`|A `ForceAuthenticator` instance that defines the required methods to handle access tokens in Salesforce API.|
|`forceNetworkManager`|A `NetworkManagerProtocol` instance that defines the requirements of a network manager.|

## Fetch Authentication Requests

Get all the REST requests for authentication. This request returns a decoded JSON response result. Use this resource and signature to define the fetch request.

`fetch(type:with:urlSession:)`


```java
func fetch<T>(type: T.Type, with request: URLRequest, urlSession: URLSession = .shared) async throws -> T where T : Decodable
```

Use the parameters in this table to create a fetch request.

|Parameters|Description|
|----------|-----------|
|`type`|A type or model of data that you want to decode from the JSON format.|
|`request`|A `URLRequest`, which is executed by `URLSession`.|

