---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ee6c4c8799a7210ef943c0d0a1dcc34e58da835430f64a1169852f6309871ad
title: ExternalEmailServices Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-externalemailservice-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-externalemailservice-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b29c3fafb7d3a190c507fff9c77adf7d876e7aeb911e60dae04452b28dfa8e6
products:
  - Salesforce Platform
---

# ExternalEmailServices Class

Access information about integration with external email services, such as sending email within Salesforce through an external email account.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## ExternalEmailServices Methods

These methods are for `ExternalEmailService`. All methods are static.

-   **[getUserOauthInfo(landingPage)](#getuseroauthinfolandingpage)**  


    Get information about whether an external email service has been authorized to send email on behalf of a user.


### `getUserOauthInfo(landingPage)`

Get information about whether an external email service has been authorized to send email on behalf of a user.

#### API Version

37.0

#### Requires Chatter

No

#### Signature

`public static getUserOauthInfo(String landingPage)`



#### Parameters

- _landingPage_

    - : Type: String

      The landing page that the user starts on when they are finished with the OAuth authorization process.

#### Return Value

Type: [`ConnectApi.UserOauthInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-oauth-user.md)

**See Also**  


-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

