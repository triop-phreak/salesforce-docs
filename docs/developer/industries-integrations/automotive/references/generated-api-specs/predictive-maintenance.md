---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01c1aae604d603e50e7d993ec832caf335fccd1a63b735f3974c46caecd95c7e
title: Predictive Maintenance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/automotive/references/generated-api-specs/predictive-maintenance.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive/references/predictive-maintenance
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20fc88e9066de9d13c2c0af377031f97fab3b5bc58bd856bdd20f77b8160c032
products:
  - Automotive
---
Predictive Maintenance

# Predictive Maintenance

Use the Automotive Predictive Maintenance API to identify vehicle faults using real-time vehicle event data and take rapid actions to rectify them. Create and get estimate notifications for vehicle repairs, locate a service dealer, find time slots and book service appointments.

**Version:** v1

Protocols: HTTPS.

## Operations

### POST Create estimate notification

`POST /v1/notification`

Creates the estimate quote for the work repairs and sends notification using the quote ID.

#### Request body

Media type: `application/json`. Schema: `object`.

*   `eventId` (_string_) The unique event identifier.  
    Example: `xyz123`.
*   `eventType` (_string_, required) The type of event, such as RepairEstimate.  
    Example: `RepairEstimate`.
*   `eventCategory` (_string_, required) The category of event, such as Notification.  
    Example: `NOTIFICATION`.
*   `systemIdentifier` (_string_, required) The vehicle identification number.  
    Example: `VIN12345`.
*   `timestamp` (_datetime_, required) The timestamp of event.  
    Example: `2023-06-05T10:30:00Z`.
*   `data` (_object_, required) The data array contains the quote-related information.
    *   `attributes` (_array of object_, required)
        *   `key` (_string_, required)  
            Example: `entity`.
        *   `value` (_string_, required)  
            Example: `Quote`.
        *   `datatype` (_string_, required)  
            Example: `text`.

_Example_

```
"eventId": "xyz123"
"eventType": "RepairEstimate"
"eventCategory": "NOTIFICATION"
"systemIdentifier": "VIN12345"
"timestamp": "2023-06-05T10:30:00Z"
"data":
  "attributes":
    -
      "key": "entity"
      "value": "Quote"
      "datatype": "text"
    -
      "key": "entityId"
      "value": "0Q0T100000000DcKAI"
      "datatype": "text"
```

#### Responses

*   **201**
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **400** Bad Request
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **401** Unauthorised
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **404** Not Found
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **405** Method Not Allowed
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **406** Not Acceptable
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **415** Unsupported Media Type
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **500** Internal Server Error
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **501** Not Implemented
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    

### GET Get estimate

`GET /v1/estimation`

Retrieves the quote details using quote ID.

#### Parameters

*   `quoteId` (query, string, required) The quote ID to get an estimate.  
    Example: `0Q0RO0000004mA50AI`.

#### Responses

*   **200**
    
    Media type: `application/json`. Schema: `object`.
    
    _Example_
    
    ```
    "compositeResponse":
      -
        "body":
          "attributes":
            "type": "Quote"
            "url": "/services/data/v59.0/sobjects/Quote/0Q0RO0000004mA50AI"
          "Name": "Test312"
          "TotalPrice": 200000.0
          "AccountId": "001RO00000B4Ic9YAF"
          "PartnerAccount": null
          "EstimatedTimeInDays__c": 3.0
          "Id": "0Q0RO0000004mA50AI"
        "httpHeaders":
          "ETag": "\"Us984/JOcCqMwSP30iqIAHTcYkZOtu3t+cP1K88szbM=\""
        "httpStatusCode": 200
        "referenceId": "refQuote"
      -
        "body":
          "totalSize": 1
          "done": true
          "records":
            -
              "attributes":
                "type": "QuoteLineItem"
                "url": "/services/data/v59.0/sobjects/QuoteLineItem/0QLRO000000Q1IS4A0"
              "LineNumber": "00000002"
              "Product2":
                "attributes":
                  "type": "Product2"
                  "url": "/services/data/v59.0/sobjects/Product2/01tRO000000lmxGYAQ"
                "Name": "Nexon"
              "TotalPrice": 200000.0
              "LaborCost__c": 33.0
              "TotalTaxAmount__c": 300.0
        "httpHeaders": {}
        "httpStatusCode": 200
        "referenceId": "refQuoteLines"
    ```
    
*   **400** Bad Request
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **401** Unauthorised
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **404** Not Found
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **405** Method Not Allowed
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **406** Not Acceptable
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **415** Unsupported Media Type
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **500** Internal Server Error
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **501** Not Implemented
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    

### GET Get work type group

`GET /v1/workTypeGroup`

Retrieves work type group using account ID.

#### Parameters

*   `accountId` (query, string, required) The account ID to retrieve the work type group.  
    Example: `001RO00000B4Ic9YAF`.

#### Responses

*   **200**
    
    Media type: `application/json`. Schema: `object`.
    
    _Example_
    
    ```
    "totalSize": 1
    "done": true
    "records":
      -
        "attributes":
          "type": "WorkTypeGroupMember"
          "url": "/services/data/v58.0/sobjects/WorkTypeGroupMember/0WzRM0000000C8i0AE"
        "Id": "0WzRM0000000C8i0AE"
        "WorkTypeGroupId": "0VSRM0000000CEG4A2"
        "WorkTypeId": "08qRM0000000J3mYAE"
        "WorkTypeGroup":
          "attributes":
            "type": "WorkTypeGroup"
            "url": "/services/data/v58.0/sobjects/WorkTypeGroup/0VSRM0000000CEG4A2"
          "Name": "Vehicle Maintenance"
    ```
    
*   **400** Bad Request
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **401** Unauthorised
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **404** Not Found
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **405** Method Not Allowed
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **406** Not Acceptable
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **415** Unsupported Media Type
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **500** Internal Server Error
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **501** Not Implemented
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    

### GET Get time slots

`GET /v1/slots`

Retrieves the available slots for appointment.

#### Parameters

*   `accountId` (query, string, required) The account ID to retrieve the available time slots for appointment.  
    Example: `001RO00000B4Ic9YAF`.
*   `workTypeGroupId` (query, string, required) The ID of the work type group to find time slots for appointment.  
    Example: `0VSRO000000043N4AQ`.

#### Responses

*   **200**
    
    Media type: `application/json`. Schema: `object`.
    
    _Example_
    
    ```
    "result":
      "territorySlots":
        -
          "slots":
            -
              "endTime": "2021-05-24T17:00:00.000Z"
              "resources":
                - "0HnB0000000LVbfKAG"
                - "0HnB0000000TavDKAS"
                - "0HnB0000000Tav3KAC"
                - "0HnB0000000TauyKAC"
              "startTime": "2021-05-24T16:00:00.000Z"
            -
              "endTime": "2021-05-24T17:30:00.000Z"
              "resources":
                - "0HnB0000000Tav3KAC"
                - "0HnB0000000TauyKAC"
              "startTime": "2021-05-24T16:30:00.000Z"
            -
              "endTime": "2021-05-24T18:00:00.000Z"
              "resources":
                - "0HnB0000000Tav3KAC"
                - "0HnB0000000TauyKAC"
              "startTime": "2021-05-24T17:00:00.000Z"
            -
              "endTime": "2021-05-24T18:30:00.000Z"
              "resources":
                - "0HnB0000000Tav3KAC"
                - "0HnB0000000TauyKAC"
              "startTime": "2021-05-24T17:30:00.000Z"
            -
              "endTime": "2021-05-24T19:00:00.000Z"
              "resources":
                - "0HnB0000000LVbfKAG"
                - "0HnB0000000TavDKAS"
                - "0HnB0000000Tav3KAC"
                - "0HnB0000000TauyKAC"
              "startTime": "2021-05-24T18:00:00.000Z"
            -
              "endTime": "2021-05-24T19:30:00.000Z"
              "resources":
                - "0HnB0000000LVbfKAG"
                - "0HnB0000000TavDKAS"
                - "0HnB0000000Tav3KAC"
                - "0HnB0000000TauyKAC"
              "startTime": "2021-05-24T18:30:00.000Z"
            -
              "endTime": "2021-05-24T20:00:00.000Z"
              "resources":
                - "0HnB0000000LVbfKAG"
                - "0HnB0000000TavDKAS"
                - "0HnB0000000Tav3KAC"
                - "0HnB0000000TauyKAC"
              "startTime": "2021-05-24T19:00:00.000Z"
          "territoryId": "0Hh2w000000XmoXCAS"
    ```
    
*   **400** Bad Request
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **401** Unauthorised
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **404** Not Found
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **405** Method Not Allowed
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **406** Not Acceptable
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **415** Unsupported Media Type
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **500** Internal Server Error
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **501** Not Implemented
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    

### POST Create service appointments

`POST /v1/appointments`

Display name: Create and Get service appointments.

Books a service appointment using work type group.

#### Request body

Media type: `application/json`. Schema: `object`.

*   `territoryId` (_string_, required) The dealer location to book service appointment.  
    Example: `0HhRO00000012sO0AQ`.
*   `accountId` (_string_, required) The account associated with the appointment request.  
    Example: `001RO00000B4Ic9YAF`.
*   `startTime` (_datetime_, required) The start time of the available appointment slot.  
    Example: `2023-07-26T18:30:00.000Z`.
*   `endTime` (_datetime_, required) The end time of the available appointment slot.  
    Example: `2023-07-26T19:30:00.000Z`.
*   `workTypeGroupId` (_string_, required) The type of service for the vehicle.  
    Example: `0VSRO000000043N4AQ`.

_Example_

```
"territoryId": "0Hh2w000000XmoXCAS"
"accountId": "001B000001McLhMIAV"
"startTime": "2021-05-24T15:30:00.000Z"
"endTime": "2021-05-24T16:30:00.000Z"
"workTypeGroupId": "0VSRM0000000CEH4A2"
```

#### Responses

*   **201**
    
    Media type: `application/json`. Schema: `object`.
    
    _Example_
    
    ```
    "result":
      "assignedResourceIds":
        - "0HnB0000000LVbfKAG"
      "serviceAppointmentId": "08pB0000000hvR6IAI"
    ```
    
*   **400** Bad Request
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **401** Unauthorised
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **404** Not Found
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **405** Method Not Allowed
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **406** Not Acceptable
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **415** Unsupported Media Type
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **500** Internal Server Error
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **501** Not Implemented
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    

### GET Get appointments

`GET /v1/appointments`

Display name: Create and Get service appointments.

Retrieves the appointment details.

#### Parameters

*   `accountId` (query, string, required) The ID of the account to get the appointment details.  
    Example: `001RO00000B4Ic9YAF`.

#### Responses

*   **200**
    
    Media type: `application/json`. Schema: `object`.
    
    _Example_
    
    ```
    "totalSize": 3
    "done": true
    "records":
      -
        "attributes":
          "type": "ServiceAppointment"
          "url": "/services/data/v57.0/sobjects/ServiceAppointment/08pS70000000196IAA"
        "AppointmentNumber": "SA-0003"
        "Status": "Scheduled"
        "SchedStartTime": "2023-03-15T16:00:00.000+0000"
        "SchedEndTime": "2023-03-15T17:00:00.000+0000"
        "ServiceTerritoryId": "0HhS700000001DYKAY"
        "WorkTypeId": "08qRO0000000piuYAA"
        "WorkTypeGroupId": "0VSRO000000043N4AQ"
        "WorkTypeGroup":
          "attributes":
            "type": "WorkTypeGroup"
            "url": "/services/data/v58.0/sobjects/WorkTypeGroup/0VSRO000000043N4AQ"
          "Name": "Wheel Alignment"
      -
        "attributes":
          "type": "ServiceAppointment"
          "url": "/services/data/v57.0/sobjects/ServiceAppointment/08pS7000000018wIAA"
        "AppointmentNumber": "SA-0001"
        "Status": "Scheduled"
        "SchedStartTime": "2023-02-15T17:00:00.000+0000"
        "SchedEndTime": "2023-02-15T18:00:00.000+0000"
        "ServiceTerritoryId": "0HhS700000001DYKAY"
        "WorkTypeId": "08qRO0000000piuYAA"
        "WorkTypeGroupId": "0VSRO000000043N4AQ"
        "WorkTypeGroup":
          "attributes":
            "type": "WorkTypeGroup"
            "url": "/services/data/v58.0/sobjects/WorkTypeGroup/0VSRO000000043N4AQ"
          "Name": "Wheel Alignment"
      -
        "attributes":
          "type": "ServiceAppointment"
          "url": "/services/data/v57.0/sobjects/ServiceAppointment/08pS7000000019BIAQ"
        "AppointmentNumber": "SA-0004"
        "Status": "Scheduled"
        "SchedStartTime": "2023-03-15T18:00:00.000+0000"
        "SchedEndTime": "2023-03-15T19:00:00.000+0000"
        "ServiceTerritoryId": "0HhS700000001DYKAY"
        "WorkTypeId": "08qRO0000000piuYAA"
        "WorkTypeGroupId": "0VSRO000000043N4AQ"
        "WorkTypeGroup":
          "attributes":
            "type": "WorkTypeGroup"
            "url": "/services/data/v58.0/sobjects/WorkTypeGroup/0VSRO000000043N4AQ"
          "Name": "Wheel Alignment"
    ```
    
*   **400** Bad Request
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **401** Unauthorised
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **404** Not Found
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **405** Method Not Allowed
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **406** Not Acceptable
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **415** Unsupported Media Type
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **500** Internal Server Error
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
*   **501** Not Implemented
    
    Media type: `application/json`. Schema: `object`.
    
    *   `code` (_string_, required) The code to indicate the status of a request.  
        Example: `200`.
    *   `message` (_string_, required) The message returned for a request.  
        Example: `Bad request`.
    *   `isSuccess` (_boolean_, required) Specifies whether the request was successful.  
        Example: `true`.
    *   `correlationId` (_string_, required) The unique ID for each event.  
        Example: `d3d2bea0-2c6f-11ee-a18a-0620c80b5a69`.
    *   `vehicleId` (_string_) The vehicle identification number.  
        Example: `VIN12345`.
    
    _Example_
    
    ```
    "code": "201"
    "message": "Created estimate notification successfully "
    "isSuccess": true
    "correlationId": "1234444"
    "vehicleId": "123"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "400"
    message: Bad request
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "401"
    message: Unauthorized
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "404"
    message: Not found
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "405"
    message: Method not allowed
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "406"
    message: Not acceptable
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "415"
    message: Unsupported media type
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "500"
    message: Internal server error
    isSuccess: false
    correlationId: "1234444"
    ```
    
    _Example_
    
    ```
    code: "501"
    message: Not Implemented
    isSuccess: false
    correlationId: "1234444"
    ```