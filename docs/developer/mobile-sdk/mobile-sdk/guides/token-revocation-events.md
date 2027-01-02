---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca77fb5c4b45654dd80a3bcd43f410f27451e6ec2135edb3dc93bb2768b7f353
title: Token Revocation Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/token-revocation-events.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/token-revocation-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22d71a90b48d22e7cf61de36c11a0966eba95ce4a9ff074b5fdef6c7881d552c
products:
  - Mobile App
---
# Token Revocation Events

When a token revocation event occurs, the `ClientManager` object sends an Android-style notification. The intent action for this notification is declared in the `ClientManager.ACCESS_TOKEN_REVOKE_INTENT` constant.

`SalesforceActivity.java`, `SalesforceListActivity.java`, `SalesforceExpandableListActivity.java`, and `SalesforceDroidGapActivity.java` implement `ACCESS_TOKEN_REVOKE_INTENT` event listeners. These listeners automatically take logged out users to the login page when the refresh token is revoked. A toast message notifies the user of this occurrence.
