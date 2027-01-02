---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8b2ef5845cd36c451e3a7201ac0e80adb4276909740a5d0e5607466bc2c0dd4
title: DCG Troubleshooting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-dcg-troubleshooting.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-dcg-troubleshooting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 818a673734f6e71dd337c7bb44f51a356ad2ebfd1afe0318913170cc25584ab8
products:
  - Industry Solutions
---
# DCG Troubleshooting

Troubleshooting helps you resolve errors you can encounter while using the Digital Commerce Gateway.

**note:** The documentation in this section applies only to customers who have purchased the Digital Commerce Gateway license. The instructions provided don't work without the Digital Commerce Gateway license.


## Health check endpoints used for validation and troubleshooting

```nolang
# Digital Commerce application
/dc/app-status
/dc/app-diagnostic

# Cache Migration application
/cm/app-status
/cm/app-diagnostic

# Cache Management
/admin/cache/status
```

## Troubleshooting Steps

Attempt to reproduce your call with a simple client, such as Curl or Postman. The following example uses the Curl client on the command line (Mac OS X).

Ensure you can successfully connect to the application.

**note:** To obtain the OAuth2 JWT, review the DCG Oauth2 Guide[DCG OAuth2 Setup and Usage](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-dcg-oauth2-setup-and-usage.md).

```nolang
auth_header=(obtain OAuth2 JWT)
curl -si -H "Content-Type: application/json; charset=UTF-8" \
    -H "authorization: Bearer ${auth_header}" \
    "https://api.envName.{customer}.dc.vloc-dev.com/dc/app-status"

HTTP/2 200
date: Thu, 04 Feb 2021 13:20:56 GMT
content-type: application/json
content-length: 754
x-amzn-requestid: f54bddd7-7974-4130-8ee9-85c26ede1d99
access-control-allow-origin: *
access-control-allow-headers:
Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token
x-amz-apigw-id: aOMsrHPKFiAFh-g=
access-control-allow-methods: DELETE,GET,HEAD,OPTIONS,PATCH,POST,PUT
x-amzn-trace-id: Root=1-601bf4b7-190d8465428dce9b6de9e065;Sampled=0
```

## HTTP Status Codes and Meanings

Depending on the returned HTTP status code, the error can result from the client configuration, the DCG deployment, or the data itself.

## HTTP Status Code 200

The DCG application is properly configured and working. If the body contains an error, then the issue lies in the configuration of products, offers, and other products in Salesforce.

## Error Status Code 401

Access denied. The credentials are invalid for this endpoint. Refer to the [DCG OAuth2 Setup and Usage](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-dcg-oauth2-setup-and-usage.md),

## Error Status Code 403

If you receive code 403 from the DCG application, it generally means that there’s a problem with the configuration of your client. It can be one of the following:

- Wrong URL / path

- Missing or misspelled headers

- Client IP outside access list when allow list has been configured (endpoints are opened to the world by default).

  ```nolang
  {"message":"Authorization header requires 'Credential' parameter. Authorization header requires 'Signature' parameter. Authorization header requires 'SignedHeaders' parameter. Authorization header requires existence of either a 'X-Amz-Date' or a 'Date' header. Authorization=..."}
  ```

## Error Status Code 429

HTTP error code 429 is linked to a specific use case of DCG where the exact same call is made multiple times in parallel (same payload, method, and URL within 20 seconds) and the data is not cached on the DCG platform. When this situation happens, only the first request is processed and forwarded to the Salesforce Org. The other requests are put in _waiting_ mode. If the forwarded request to Salesforce fails, it returns an HTTP error code 500 with the description of the error in the body.

The other waiting requests, however, do not have access to the error context except for data still missing from the cache. At this point, the requests return Error Code 429 with the message, "Retry after some time". The waiting time is no more than 20 seconds for each waiting request.

To solve this issue, it is necessary to identify and correct the initial request that returns the HTTP error code 500 (see the section below on Error Code 500). Once this request is fixed and returns a 200, then the requests returning Error Code 429 cease.

## Error Status Code 412

These codes generally indicate an issue with the DC API request itself or the data sets retrieved. The following sections describe the most common setup-related error messages with typical resolution actions. If the error message isn’t listed, and the issue isn’t self-explanatory, feel free to contact Customer Support or Professional Services.

- case: **`{"message":null}`**: There’s an issue with DCG setup. contact Salesforce Customer Support.

- case: **`invalid_client - invalid client credentials`**: The JWT public certificate in the Salesforce Connected Application doesn’t match the private key used by DCG.

  Solution: Ensure you’ve uploaded the correct public certificate for the environment (check issuer and expiration date). You can ask Customer Support to resend you the public certificate if you’re not sure.

  ```nolang
  {"timestamp":1550215547892,"status":500,"error":"Internal Server Error","message":"V3 API Exception : \"SFDC-Client:  getOfferDetails  API Error\" error_description: \"V3 API Exception : \"invalid_client\" error_description: \"invalid client credentials\"\"","path":"/dc/v3/catalogs/CATALOG_ID/offers/OFFER_ID"}
  ```

- case: **`invalid_grant - invalid assertion`**: The JWT public certificate is missing from the Salesforce Connected Application. Retrieve the public certificate sent by the Salesforce Customer Support team and add it to the connected application. Refer to the DCG Setup guide.

  Sample Message:

  ```nolang
  {"timestamp":1557490004994,"status":500,"error":"Internal Server Error","message":"V3 API Exception : \"SFDC-Client:  getOffers  API Error \" error_description: \"V3 API Exception : \"invalid_grant\" error_description: \"invalid assertion\"\"","path":"/dc/v3/catalogs/PHONES/offers"}
  ```

- case: **`invalid_grant - user hasn't approved this consumer`**.

  This error can have one of the following causes:

  - The Salesforce User username is invalid (for example, a typo in the username or spaces in the username) or the Salesforce Org type is incorrect (sandbox/test vs standard/login). Ensure the username and Salesforce Org type communicated are correct.

  - The Connected Application hasn’t been properly configured. See: [Preferred method: OAuth policy configuration for the Connected App](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-preferred-methodoauth-policy-configuration-for-the-connectedapp.md).

  Sample Message:

  ```nolang
  {"timestamp":1570183058235,"status":500,"error":"Internal Server Error","message":"V3 API Exception : \"SFDC-Client:  getOffers  API Error\" error_description: \"V3 API Exception : \"invalid_grant\" error_description: \"user hasn't approved this consumer\"\"","path":"/dc/v3/catalogs/PHONES/offers"}
  ```

- case: **`invalid_grant - audience is invalid`**: The OAuth2 JWT server URL is incorrect: contact Customer Support to confirm the Salesforce Org type and domain configuration. Also, see:

  - [OAuth 2.0 Authorization Errors](https://help.salesforce.com/articleView?id=remoteaccess_oauth_flow_errors.htm)

  - [How to determine the correct 'audience' and 'uri' when using OAuth 2.0 JSON Web Token (JWT) Bearer Token Flow](https://salesforce.stackexchange.com/questions/214850/how-to-determine-the-correct-audience-and-uri-when-using-oauth-2-0-json-web) on StackExchange

  Sample Message:

  ```nolang
  {..."invalid_grant" error_description: "audience is invalid"}
  ```

- case: **`invalid_client_id - client identifier invalid`**: This situation may occur after Salesforce Org Sandbox Refresh. If you performed a refresh, follow the instructions in [DCG Connected App Setup](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-dcg-connected-app-setup.md) and open a ticket with the Salesforce Industries support team to request the full reintegration.

  Other than an org refresh, this case means there is an internal issue with the DCG applications configuration, so contact customer support.

  Sample Message:

  ```nolang
  {..."status_api_message":"V3 API Exception : \"invalid_client_id\" error_description: \"client identifier invalid\""}
  ```

- case: **`invalid_grant authentication failure`**: the integration username is deactivated, expired or generally invalid.

  - Ensure the DCG integration username provided to the Salesforce Industries team for DCG integration with the SF Org is still valid.

  - Alternatively, raise a case with the salesforce support to re-integrate the environment using a new service account or user account for integration. Refer to the page [Digital Commerce Gateway Setup](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-dcg-setup.md)

  - If you don't know which integration username is in use, raise a case with the salesforce support

  ```nolang
  { "message": "invalid_grant authentication failure ", "status": 500, "error": "BAD_GATEWAY", "timestamp": 1720673080750 }
  ```

- case: **`HTTP ERROR 404 - Could not find a match for URL`**: The DCG and CME applications are misconfigured. Contact Customer Support to review the CME package installation method, the Salesforce Organization type, and the configured catalogs.

  Sample Message:

  ```nolang
  {"timestamp":1570717059452,"status":500,"error":"Internal Server Error","message":"V3 API Exception : \"SFDC-Client:  getOffers  API Error\" error_description: \"HTTP ERROR : Status Code: HTTP/1.1 404 Not Found, Response:  [{\"errorCode\":\"NOT_FOUND\",\"message\":\"Could not find a match for URL\"}]\"","path":"/dc/v3/catalogs/SAMPLE_CATALOG/offers"}
  ```

## DCG Application Timeout

The DCG application is bound by multiple timeouts. The main one is the API Request Timeout of 29 seconds. No request to the DCG API takes more than 29 seconds to complete (whether successful or not).

The other timeouts to be aware of are described in the following table.

| Timeout                    | Description                                                                                                                                                                                                                                                                                                                                                                        |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| API Request Timeout        | The API Request Timeout is 29 seconds and can’t currently be changed for the DCG endpoints.                                                                                                                                                                                                                                                                                        |
| Salesforce query timeout   | The Salesforce query timeout from the Salesforce org side is 120 seconds (**`SOQL QUERY_TIMEOUT`**). It can’t be modified. The Salesforce query timeout from the DCG side is 25 seconds by default and can be changed by filing a ticket with Customer Success.                                                                                                                    |
| Request processing timeout | For production (or other performance-optimized) API environments, the timeout of the processing of a request is 30 seconds. For non-production API environments, the timeout for processing of a request is 299 seconds (~5 minutes). Even if an API request times out at 29 seconds, the processing of that request can continue. But it's bound by the Salesforce query timeout. |
