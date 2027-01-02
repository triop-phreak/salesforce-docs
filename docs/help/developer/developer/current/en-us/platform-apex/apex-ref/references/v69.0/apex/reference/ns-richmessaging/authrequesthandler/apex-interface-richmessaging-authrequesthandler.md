---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd68145e9c818fb70b2fad33b1018e6fa9a5c00fcfb0a2863a2c36f4f7ea42c8
title: AuthRequestHandler Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/authrequesthandler/apex-interface-richmessaging-authrequesthandler.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-richmessaging-authrequesthandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcef06ca8b6d44e3286917b4775a80984ea886d92c6a0eeb90bea0a55cc617d2
products:
  - Salesforce Platform
---

# AuthRequestHandler Interface

Use this interface to handle authorization request responses.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

## Usage

When using this interface, the following limits are overridden. See [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html) in the Apex Developer Guide.

**Overridden Limits**

| Limit Name                                                                      | Overridden Value |
| ------------------------------------------------------------------------------- | ---------------- |
| Total number of SOQL queries issued                                             | 2                |
| Total number of records retrieved by a single SOSL query                        | 2                |
| Total number of DML statements issued                                           | 1                |
| Total number of records processed as a result of DML statements                 | 1                |
| Total number of callouts (HTTP requests or web services calls) in a transaction | 2                |

- **[AuthRequestHandler Methods](#authrequesthandler-methods)**

- **[AuthRequestHandler Example Implementation](#authrequesthandler-example-implementation)**

## AuthRequestHandler Methods

The following are methods for `AuthRequestHandler`.

- **[handleAuthRequest(var1)](#handleauthrequestvar1)**


    Handles authorization request response.

### `handleAuthRequest(var1)`

Handles authorization request response.

#### Signature

`public RichMessaging.AuthRequestResult handleAuthRequest(RichMessaging.AuthRequestResponse var1)`


#### Parameters

- **_var1_**: Type: [RichMessaging.AuthRequestResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/authrequestresponse/apex-class-richmessaging-authrequestresponse.md#authrequestresponse-class) The authorization response.

#### Return Value

Type: [RichMessaging.AuthRequestResult](https://developer.salesforce.com/docs/platform/apex-ref/references/authrequestresult/apex-class-richmessaging-authrequestresult.md#authrequestresult-class)

## AuthRequestHandler Example Implementation

This is an example implementation of the `RichMessaging.AuthRequestHandler` interface.



```apex
global class SampleAuthRequestHandler implements RichMessaging.AuthRequestHandler {

    global RichMessaging.AuthRequestResult handleAuthRequest(RichMessaging.AuthRequestResponse authReqResponse) {

        // Get contact email from messaging session
        String sessionId = authReqResponse.getContextRecordId();
        String contactEmail = [select MessagingSession.EndUserContact.Email from MessagingSession where id = :sessionId].EndUserContact.Email;

        RichMessaging.AuthRequestResultStatus authRequestStatus = RichMessaging.AuthRequestResultStatus.DECLINED;
        DateTime dt = DateTime.now();

        // Get user info if there's a valid contact email
        if (!String.isBlank(contactEmail)) {
            String userInfoUrl = 'https://api.MY_AUTH_DOMAIN.com/v1/';

            HttpRequest req = new HttpRequest();

            req.setEndpoint(userInfoUrl);
            req.setHeader('Content-Type','application/json');
            req.setMethod('GET');
            req.setHeader('Authorization', 'Bearer '+authReqResponse.getAccessToken());
            Http http = new Http();
            HTTPResponse res = http.send(req);

            String responseBody = res.getBody();

            UserWrapper userInfo = (UserWrapper)System.JSON.deserialize(responseBody, UserWrapper.class);

            if (userInfo.email == contactEmail) {
                authRequestStatus = RichMessaging.AuthRequestResultStatus.AUTHENTICATED;
                dt = dt.addHours(6);
            }
         }

        return new RichMessaging.AuthRequestResult(
            null,
            authRequestStatus,
            dt);
    }

    public class UserWrapper{
        public String href;
        public String display_name;
        public String type;
        public String country;
        public String product;
        public String email;
    }
}
```
