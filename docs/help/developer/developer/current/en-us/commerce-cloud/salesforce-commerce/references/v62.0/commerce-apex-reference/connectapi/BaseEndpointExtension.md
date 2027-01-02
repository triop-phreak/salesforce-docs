---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51ad2a7ca4d32867d10a0bada147819133e5d321b860017878c7f0a02cf3a351
title: connectapi.BaseEndpointExtension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/connectapi/BaseEndpointExtension.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/BaseEndpointExtension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc3f2afce631f5801b591854ae947a5697892602ee25358eaa625505a0c98e46
products:
  - B2B Commerce
---
# connectapi.BaseEndpointExtension

## Methods

### `global beforeGet(ConnectApi request)`

Override to manipulate the incoming payload for the GET verb.

#### Parameters

| Param                      | Description                                                                               |
| -------------------------- | ----------------------------------------------------------------------------------------- |
| `EndpointExtensionRequest` | object contains a map of String to Object, which contains all data passed to the service. |

#### Returns

| Type       | Description                                                |
| ---------- | ---------------------------------------------------------- |
| ConnectApi | the EndpointExtensionRequest which may have been modified. |

### `global afterGet(ConnectApi response, ConnectApi request)`

Override to manipulate the outgoing payload for the GET verb.

#### Parameters

| Param                       | Description                                                                               |
| --------------------------- | ----------------------------------------------------------------------------------------- |
| `EndpointExtensionRequest`  | object contains a map of String to Object, which contains all data passed to the service. |
| `EndpointExtensionResponse` | object contains all data being passed out of the service.                                 |

#### Returns

| Type       | Description                                                 |
| ---------- | ----------------------------------------------------------- |
| ConnectApi | the EndpointExtensionResponse which may have been modified. |

### `global beforePost(ConnectApi request)`

Override to manipulate the incoming payload for the POST verb.

#### Parameters

| Param                      | Description                                                                               |
| -------------------------- | ----------------------------------------------------------------------------------------- |
| `EndpointExtensionRequest` | object contains a map of String to Object, which contains all data passed to the service. |

#### Returns

| Type       | Description                                                |
| ---------- | ---------------------------------------------------------- |
| ConnectApi | the EndpointExtensionRequest which may have been modified. |

### `global afterPost(ConnectApi response, ConnectApi request)`

Override to manipulate the outgoing payload for the POST verb.

#### Parameters

| Param                       | Description                                                                               |
| --------------------------- | ----------------------------------------------------------------------------------------- |
| `EndpointExtensionRequest`  | object contains a map of String to Object, which contains all data passed to the service. |
| `EndpointExtensionResponse` | object contains all data being passed out of the service.                                 |

#### Returns

| Type       | Description                                                 |
| ---------- | ----------------------------------------------------------- |
| ConnectApi | the EndpointExtensionResponse which may have been modified. |

### `global beforePatch(ConnectApi request)`

Override to manipulate the incoming payload for the PATCH verb.

#### Parameters

| Param                      | Description                                                                               |
| -------------------------- | ----------------------------------------------------------------------------------------- |
| `EndpointExtensionRequest` | object contains a map of String to Object, which contains all data passed to the service. |

#### Returns

| Type       | Description                                                |
| ---------- | ---------------------------------------------------------- |
| ConnectApi | the EndpointExtensionRequest which may have been modified. |

### `global afterPatch(ConnectApi response, ConnectApi request)`

Override to manipulate the outgoing payload for the PATCH verb.

#### Parameters

| Param                       | Description                                                                               |
| --------------------------- | ----------------------------------------------------------------------------------------- |
| `EndpointExtensionRequest`  | object contains a map of String to Object, which contains all data passed to the service. |
| `EndpointExtensionResponse` | object contains all data being passed out of the service.                                 |

#### Returns

| Type       | Description                                                 |
| ---------- | ----------------------------------------------------------- |
| ConnectApi | the EndpointExtensionResponse which may have been modified. |

### `global beforePut(ConnectApi request)`

Override to manipulate the incoming payload for the PUT verb.

#### Parameters

| Param                      | Description                                                                               |
| -------------------------- | ----------------------------------------------------------------------------------------- |
| `EndpointExtensionRequest` | object contains a map of String to Object, which contains all data passed to the service. |

#### Returns

| Type       | Description                                                |
| ---------- | ---------------------------------------------------------- |
| ConnectApi | the EndpointExtensionRequest which may have been modified. |

### `global afterPut(ConnectApi response, ConnectApi request)`

Override to manipulate the outgoing payload for the PUT verb.

#### Parameters

| Param                       | Description                                                                               |
| --------------------------- | ----------------------------------------------------------------------------------------- |
| `EndpointExtensionRequest`  | object contains a map of String to Object, which contains all data passed to the service. |
| `EndpointExtensionResponse` | object contains all data being passed out of the service.                                 |

#### Returns

| Type       | Description                                                 |
| ---------- | ----------------------------------------------------------- |
| ConnectApi | the EndpointExtensionResponse which may have been modified. |

### `global beforeDelete(ConnectApi request)`

Override to manipulate the incoming payload for the DELETE verb.

#### Parameters

| Param                      | Description                                                                               |
| -------------------------- | ----------------------------------------------------------------------------------------- |
| `EndpointExtensionRequest` | object contains a map of String to Object, which contains all data passed to the service. |

#### Returns

| Type       | Description                                                |
| ---------- | ---------------------------------------------------------- |
| ConnectApi | the EndpointExtensionRequest which may have been modified. |

### `global afterDelete(ConnectApi response, ConnectApi request)`

Override to manipulate the outgoing payload for the DELETE verb.

#### Parameters

| Param                       | Description                                                                               |
| --------------------------- | ----------------------------------------------------------------------------------------- |
| `EndpointExtensionRequest`  | object contains a map of String to Object, which contains all data passed to the service. |
| `EndpointExtensionResponse` | object contains all data being passed out of the service.                                 |

#### Returns

| Type       | Description                                                 |
| ---------- | ----------------------------------------------------------- |
| ConnectApi | the EndpointExtensionResponse which may have been modified. |

---
