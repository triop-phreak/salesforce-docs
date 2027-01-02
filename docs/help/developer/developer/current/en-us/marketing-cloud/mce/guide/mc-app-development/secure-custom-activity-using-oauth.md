---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7065bc92be40169d0a4d9915d25e8b5d347b77b60c9aa6bb80880c32b0edc30
title: Secure a Custom Activity Using an OAuth 2.0 Bearer Token
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-app-development/secure-custom-activity-using-oauth.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/secure-custom-activity-using-oauth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 254bf5d0512221ec9ffefbd67e14f67610d779b4b351386831ab4eba2ff1a122
products:
  - Marketing Cloud Engagement
---
# Secure a Custom Activity Using an OAuth 2.0 Bearer Token

Marketing Cloud Engagement supports the use of OAuth 2.0 bearer tokens in calls to external services. By using OAuth 2.0 bearer tokens, you can increase the security of requests that come into and out of Marketing Cloud Engagement.

## Create a JWT Bearer Token

To use OAuth 2.0 to secure your requests to external services, you must first configure Marketing Cloud Engagement to obtain bearer tokens from your token exchange endpoint. After you configure Marketing Cloud Engagement to obtain these tokens, it automatically uses them in the request headers for requests that you make to external applications.

1. In Setup, under Data Management, select **Key Management**.
2. Click **Create**.
3. For Key Type, choose **Security Context**.
4. For Name, enter a name for the key.
5. For External Key, enter an external key.  
   The value that you enter can contain only ASCII characters.
6. For Grant Type, select the type of grant to issue:

   - To create a key that is authenticated using a client key and client secret, select **Client Credentials**. This option is helpful for basic server-to-server authentication. This type of grant is defined in [section 2.3.1 of RFC 6749](https://datatracker.ietf.org/doc/html/rfc6749#section-2.3.1).
   - To create a key that is authenticated using a private key in a signed JWT, select **Client Credentials with JWT assertion**. This option is helpful for secure authentication between servers. This type of grant is defined in [section 4.2 of RFC 7521](https://datatracker.ietf.org/doc/html/rfc7521#section-4.2) and [section 2.2 of RFC 7523](https://datatracker.ietf.org/doc/html/rfc7523#section-2.2).
   - To create a key that is authenticated using a JWT that contains a user assertion, select **Authorization grant with JWT assertion**. This option is helpful in single sign-on (SSO) scenarios. This type of grant is defined in [section 4.1 of RFC 7521](https://datatracker.ietf.org/doc/html/rfc7521#section-4.1) and [section 2.1 of RFC 7523](https://datatracker.ietf.org/doc/html/rfc7523#autoid-5).

7. For Content Type, select a value to use in the `content-type` headers of requests that Marketing Cloud Engagement sends to the external application. Choose from these options:

   - **application/json**
   - **application/x-www-form-urlencoded**

   **note:** Make sure that the value you select aligns with the content type that the token endpoint expects.

8. Complete the remaining fields for the grant type you selected. This table lists the properties that you specify to create a key.

| Property               | Applies to These Grant Types                                                                                                      | Description                                                                                                      |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Audience**           | <ul><li>Authorization grant with JWT assertion</li><li>Client Credentials with JWT Assertion</li></ul>                            | The JWT audience name to use in the token exchange.                                                              |
| **Client ID**          | Client Credentials                                                                                                                | A public identifier for the client.                                                                              |
| **Client Secret**      | Client Credentials                                                                                                                | The private credential that is used to authenticate the client.                                                  |
| **Issuer**             | <ul><li>Authorization grant with JWT assertion</li><li>Client Credentials with JWT Assertion</li></ul>                            | The JWT issuer name to use in the token exchange.                                                                |
| **Key ID**             | <ul><li>Authorization grant with JWT assertion</li><li>Client Credentials with JWT Assertion</li></ul>                            | The unique ID that identifies the key used to sign the JWT for an authorization grant.                           |
| **Private Key**        | <ul><li>Authorization grant with JWT assertion</li><li>Client Credentials with JWT Assertion</li></ul>                            | An RSA private key in PEM format.                                                                                |
| **Subject**            | <ul><li>Authorization grant with JWT assertion</li><li>Client Credentials with JWT Assertion</li></ul>                            | The JWT subject to use in the token exchange.                                                                    |
| **Token Endpoint**     | <ul><li>Client Credentials</li><li>Client Credentials with JWT Assertion</li></ul>                                                | The URL of the external web service to call to retrieve an access token.                                         |
| **Valid Service URLs** | <ul><li>Authorization grant with JWT assertion</li><li>Client Credentials</li><li>Client Credentials with JWT Assertion</li></ul> | The URLs that the returned access token applies to. Enter each URL on a new line. You can specify up to 10 URLs. |

9. To add extra parameters to the key request, specify them in the Key and Value fields, and then click **Add**.  
   If you add parameters, you must specify both the key and the value.
10. Save the key.

## Use the Bearer Token in Journeys

After you configure Marketing Cloud Engagement to perform token exchanges, you can create or update journeys to use OAuth 2.0 authentication. In your custom activity, add a `securityOptions` object. The object must contain this information. (Substitute `<externalKeyName>` for the name that you provided when you configured the key exchange.)

```json
"securityOptions": {
  "securityType": "securityContext",
  "securityContextKey": "<externalKeyName>"
}
```

## Sample Journey Request Payload

```json
{
  "key": "<journeyKey>",
  "name": "<journeyName>",
  "version": 1,
  "workflowApiVersion": 1,
  "activities": [
    {
      "key": "REST-1",
      "name": "Custom REST Activity",
      "type": "REST",
      "outcomes": [
        {
          "next": null
        }
      ],
      "arguments": {
        "execute": {
          "inArguments": [
            {
              "message": "<message>"
            }
          ],
          "outArguments": [],
          "url": "https://example.com/post.php?dir=et_rest_activity_execute",
          "body": "<emailBody>",
          "headers": "",
          "useJwt": false,
          "securityOptions": {
            "securityType": "securityContext",
            "securityContextKey": "<externalKeyName>"
          }
          "timeout": 10000
        }
      },
      "configurationArguments": {
        "save": {
          "url": "https://example.com/post.php?dir=et_rest_activity_save",
          "body": "",
          "headers": "",
          "useJwt": false,
          "securityOptions": {
            "securityType": "securityContext",
            "securityContextKey": "<externalKeyName>"
          }
        },
        "validate": {
          "url": "https://example.com/post.php?dir=et_rest_activity_validate",
          "body": "",
          "headers": "",
          "useJwt": false,
          "securityOptions": {
            "securityType": "securityContext",
            "securityContextKey": "<externalKeyName>"
          }
        },
        "publish": {
          "url": "https://example.com/post.php?dir=et_rest_activity_publish",
          "body": "",
          "headers": "",
          "useJwt": false,
          "securityOptions": {
            "securityType": "securityContext",
            "securityContextKey": "<externalKeyName>"
          }
        }
      },
      "metaData": {
        "isConfigured": true
      }
    }
  ],
  "triggers": [],
  "goals": [],
  "entryMode": "SingleEntryAcrossAllVersions",
  "executionMode": "Production",
  "status": "Draft"
}
```
