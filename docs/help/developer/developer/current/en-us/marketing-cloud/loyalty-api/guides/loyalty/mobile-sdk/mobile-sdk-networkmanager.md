---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5328fde07334febd10b35a5bfcd2b9e86f45d209e9947acf863be9a7d2e05ad5
title: NetworkManager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-networkmanager.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-networkmanager.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 696fc23c3ed669510e12e591b6efcec359a0246cc31c72c0ae8b8a5c6312c1e6
products:
  - Loyalty Management
---

# NetworkManager

The `NetworkManager` class manages network requests and processing of data. The NetworkManager class conforms to the NetworkManagerProtocol, which defines the set of methods and properties that are used to manage network requests and responses.

Use this signature to define the `NetworkManager` class.


```java
public class NetworkManager : NetworkManagerProtocol
```

## Create a Shared Instance

Create a shared instance of the `NetworkManager` class by using this signature.

`shared`


```java
public static let shared: NetworkManager
```

## Get REST Requests

Use Async/Await to get all the REST requests asynchronously by using this signature.

`fetch(type:request:urlSession:)`


```java
public func fetch<T>(type: T.Type, request: URLRequest, urlSession: URLSession = URLSession.shared) async throws -> T where T : Decodable
```

Use the parameters in this table to create a fetch request.

|Parameters|Description|
|----------|-----------|
|type|A type or model of data that you want to decode from the JSON format.|
|request|The `URLRequest`, which is executed by `URLSession`.|
|urlSession|An instance of `URLSession`, which is used to execute the request and manage HTTP requests and responses. The default instance is `URLSession.shared`.|

