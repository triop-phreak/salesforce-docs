---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85812e955414064edc5a0366f7d3aed4f241e97a0c828e434777185080e5f513
title: commerce_inventory.UpsertReservationResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v64.0/commerce-apex-reference/commerce_inventory/UpsertReservationResponse.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/UpsertReservationResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4030ca5e36699ad7508e895c398fb6be1ca7ed326b59c95c7fd236beb95e6c5
products:
  - B2B Commerce
---
# commerce_inventory.UpsertReservationResponse

## Constructors

### `global UpsertReservationResponse()`

Instantiates a new upsert reservation response. Including the java reference Dto

---

## Methods

### `global String getErrorCode()`

Gets error code.

#### Returns

| Type     | Description    |
| -------- | -------------- |
| `String` | the error code |

### `global void setErrorCode(String errorCode)`

Sets error code.

#### Parameters

| Param       | Description    |
| ----------- | -------------- |
| `errorCode` | the error code |

### `global String getErrorMessage()`

Gets error message.

#### Returns

| Type     | Description       |
| -------- | ----------------- |
| `String` | the error message |

### `global void setErrorMessage(String errorMessage)`

Sets error message.

#### Parameters

| Param          | Description       |
| -------------- | ----------------- |
| `errorMessage` | the error message |

### `global Boolean getSucceed()`

Gets succeed.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` | the succeed |

### `global void setSucceed(Boolean succeed)`

Sets succeed.

#### Parameters

| Param     | Description |
| --------- | ----------- |
| `succeed` | the succeed |

### `global ID getReservationSourceId()`

Gets reservation source id.

#### Returns

| Type | Description               |
| ---- | ------------------------- |
| `ID` | the reservation source id |

### `global void setReservationSourceId(ID reservationSourceId)`

Sets reservation source id.

#### Parameters

| Param                 | Description               |
| --------------------- | ------------------------- |
| `reservationSourceId` | the reservation source id |

### `global String getReservationIdentifier()`

Gets reservation identifier.

#### Returns

| Type     | Description                |
| -------- | -------------------------- |
| `String` | the reservation identifier |

### `global void setReservationIdentifier(String reservationIdentifier)`

Sets reservation identifier.

#### Parameters

| Param                   | Description                |
| ----------------------- | -------------------------- |
| `reservationIdentifier` | the reservation identifier |

### `global List<UpsertItemReservationResponse> getItems()`

Get items epn upsert item reservation response.

#### Returns

| Type                                  | Description                              |
| ------------------------------------- | ---------------------------------------- |
| `List<UpsertItemReservationResponse>` | the epn upsert item reservation response |

### `global void setItems(List<UpsertItemReservationResponse> items)`

Sets reservation identifier.

#### Parameters

| Param                   | Description                |
| ----------------------- | -------------------------- |
| `reservationIdentifier` | the reservation identifier |

---
