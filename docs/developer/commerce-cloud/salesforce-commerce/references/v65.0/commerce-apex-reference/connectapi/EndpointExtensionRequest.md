---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b45c0ef46155fb6a9e62bf7f293cc6ec2bebd44b620c15533b2bd8e613a9d36
title: connectapi.EndpointExtensionRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v65.0/commerce-apex-reference/connectapi/EndpointExtensionRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/EndpointExtensionRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fe6068b5c01bb0f60832f896892babcdfb13fe27c18b4997b06387e89dedf65
products:
  - B2B Commerce
---
# connectapi.EndpointExtensionRequest

## Constructors

### `global EndpointExtensionRequest(Map<String,Object> params, core apexRepresentationHelper)`

A wrapper for the request payload. If additional values are required to be manipulated this can be achieved without breaking compatability.

#### Parameters

| Param | Description                                 |
| ----- | ------------------------------------------- |
| `the` | map of parameters passed into the endpoint. |

---

## Methods

### `global getParam(String name)`

#### Parameters

| Param  | Description                                         |
| ------ | --------------------------------------------------- |
| `name` | - a specific parameter that was passed to endpoint. |

#### Returns

| Type   | Description                                   |
| ------ | --------------------------------------------- |
| Object | the value associated with the parameter name. |

### `global setParam(String name, Object value)`

#### Parameters

| Param   | Description                                    |
| ------- | ---------------------------------------------- |
| `name`  | - a specific parameter to be added or updated. |
| `value` | - to be associated with the parameter name.    |

### `global getKeys()`

#### Returns

| Type        | Description                    |
| ----------- | ------------------------------ |
| Set<String> | all available parameter names. |

---
