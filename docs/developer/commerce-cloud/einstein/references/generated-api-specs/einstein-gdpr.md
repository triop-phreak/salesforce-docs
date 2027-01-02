---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a48df4f67394484d0ebd0fcbdf5e1a897c55995692ffd1d90dec33855d1f397d
title: Einstein GDPR
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/einstein/references/generated-api-specs/einstein-gdpr.md
canonical_url: https://developer.salesforce.com/docs/commerce/einstein-api/references/einstein-gdpr
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04a72f56ba58d14220edb0f0885cfe76caf3a30f8aa50a290fad7ffd3e91ebc2
products:
  - B2C Commerce
---
Einstein GDPR

# Einstein GDPR

The Einstein GDPR Delete API enables you to delete buyer and shopper data from the Einstein data engine.

**Version:** v3

## Servers

*   `https://api.cquotient.com/v3`

## Security

*   `AMAuth` (oauth2)
    
    If you're bulk uploading files or using GDPR Delete APIs, you must pass an OAuth2 `Authorization` header with an Account Manager access token. To get that token, make the following request:
    
    ```
    curl -X POST \
      https://account.demandware.com/dw/oauth2/access_token \
      -H 'Authorization: Basic <INSERT BASIC AUTH HERE>' \
      -H 'Content-Type: application/x-www-form-urlencoded' \
      -d 'grant_type=client_credentials'
    ```
    
    For the Basic Authorization header, use base64 encoded `<Client ID>:<Password>`
    
    *   OAuth flow clientCredentials (tokenUrl: https://account.demandware.com/dw/oauth2/access\_token)

## Operations

### POST sendGDPRDelete

`POST /privacy/{siteId}/delete`

Operation ID: `sendGDPRDelete`. Security: AMAuth.

Alerts Einstein when a GDPR delete request is made by the customer or merchant.

#### Parameters

*   `siteId` (path, string, required) The Einstein Site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your Commerce Cloud Account Manager API Client ID. Locate this value in Business Manager, under Administration > Site Development > Open Commerce API Settings. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but ideally you should create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `objects` (_object_, required) The request body supports two parameters - idType and idValue which must be encapsulated by objects key.
    *   `idType` (_string_, required)
        
        Indicates the type of ID to identify shopper data. The idType can be a - emailId, userId and cookieId.
        
        emailId - Email address of the buyer or shopper.
        
        userId - Unique identifier of a logged-in shopper (for example, a login\_id, username, or userId value specific to the Einstein API).
        
        cookieId - Unique identifier of an anonymous shopper. Typically, the cookieId is the value of a first-party cookie. (See [User Identifier Parameters](https://developer.salesforce.com/docs/commerce/einstein-api/guide/einstein-recommendations-overview.html#user-identifier-parameters) for more information).
        
    *   `idValue` (_string_, required) The ID value for the given idType.

#### Responses

*   **202** A successful response contains delete Id and delete status link.
    
    Media type: `application/json`. Schema: `GDPRDeleteResponse`.
    
*   **400** A validation error response contains a description of the problem.
*   **403** Either the provided client ID or authorization token was invalid.

### POST getGDPRDeleteStatus

`POST /privacy/{siteId}/delete/{deleteId}/status`

Operation ID: `getGDPRDeleteStatus`. Security: AMAuth.

Gets the status of the delete request.

#### Parameters

*   `siteId` (path, string, required) The Einstein Site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `deleteId` (path, string, required)
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your Commerce Cloud Account Manager API Client ID. Locate this value in Business Manager, under Administration > Site Development > Open Commerce API Settings. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but ideally you should create one specifically for Einstein API calls.

#### Responses

*   **200** A successful response shows the status - PENDING or COMPLETE.
    
    Media type: `application/json`. Schema: `GDPRDeleteStatusResponse`.
    
*   **400** An invalid request ID.
*   **403** Either the provided client ID or authorization token was invalid.

## Schemas

### GDPRDeleteResponse

*   `deleteId` (_string_, required) The ID of the queued delete request.
*   `deleteStatusLink` (_string_, required) The link to use to check the status of the delete request.

### GDPRDeleteStatusResponse

*   `status` (_string_, required) The status of the delete request.

### EinsteinSiteIdParam

The Einstein Site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.

Type: `string`.

### ClientIdParam

Make sure to pass the `x-cq-client-id` header with your Commerce Cloud Account Manager API Client ID. Locate this value in Business Manager, under Administration > Site Development > Open Commerce API Settings. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but ideally you should create one specifically for Einstein API calls.

Type: `string`.

### ValidationError

*   `code` (_string_, required) A short error code to classify types of errors.  
    Example: `ValidationError`.
*   `errors` (_array of object_, required) A set of invalid parameters.
    *   `location` (_string_, required) The location of the invalid parameter.  
        Example: `body`.
    *   `msg` (_string_, required) A message describing why the parameter is invalid.  
        Example: ``Must provide a `products` array.``.
    *   `param` (_string_, required) The name of the invalid parameter.  
        Example: `products`.
*   `msg` (_string_, required) A descriptive message about the error that you can use to troubleshoot problems.  
    Example: ``There was a problem validating the request. See `errors`.``.