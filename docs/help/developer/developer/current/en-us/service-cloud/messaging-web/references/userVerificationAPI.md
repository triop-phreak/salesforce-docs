---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 563cfa2ddc360f013ef2a1502016a224206f979699e7b7a2419aefba01c2f4a6
title: userVerificationAPI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-web/references/userVerificationAPI.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-web/references/m4w-reference/userVerificationAPI.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e56241220b586952da37c6830012b8c5f4325f3dc060398237b54d3bb2dc994
products:
  - Digital Engagement
---
# userVerificationAPI

This object contains all the APIs associated with user verification. See [User Verification](https://developer.salesforce.com/docs/service/messaging-web/guide/user-verification.html).

## clearSession

This method clears all messaging and user data from all tabs and windows.

### Parameters

Optional. To end the session for authenticated conversations, set `shouldEndSession` to `true`. To remove messaging components for unauthorized sessions, use the [`removeAllComponents`](https://developer.salesforce.com/docs/service/messaging-web/references/m4w-reference/utilAPI.md#removeallcomponents) API. The default is `false`.

### Example

```javascript
embeddedservice_bootstrap.userVerificationAPI
  .clearSession(true)
  .then(() => {
    // TO DO: Handle success
  })
  .catch((error) => {
    // TO DO: Handle error
  })
  .finally(() => {
    // TO DO: Handle regardless of result
  });
```

## `setIdentityToken({parameters})`

This method passes the user verification token to Salesforce. You must call this method for every tab or window that requires access to the authorized messaging conversation. Since the token is stored in the browser’s memory, call this method after a page refresh. Also, call this method with a renewed token when the token expires (see [`onEmbeddedMessagingIdentityTokenExpired`](https://developer.salesforce.com/docs/service/messaging-web/guide/event-listeners.html)). You can also call this method before the token expires to renew the token proactively. This method must be called after the [`onEmbeddedMessagingReady`](https://developer.salesforce.com/docs/service/messaging-web/guide/event-listeners.html) event is dispatched.

### Parameters

`{parameters}`: Required. A JSON object containing the identity token information.

| Parameter         | Type   | Description                                                                       |
| ----------------- | ------ | --------------------------------------------------------------------------------- |
| identityTokenType | string | The type of identity that is being provided. Currently, this value must be `JWT`. |
| identityToken     | string | The user identity token encoded using the RS256 algorithm.                        |

### Example

```javascript
embeddedservice_bootstrap.userVerificationAPI.setIdentityToken({
  identityTokenType: "JWT",
  identityToken: customer_signed_jwt,
});
```
