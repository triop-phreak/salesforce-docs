---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fae8d79a0bd257f98dd717f2c0207972321dfcc86d6ae20bfdd59ce87296dea
title: "SDK Example: Sign Out User (Fall '20)"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-sdk-examplesign-out-userfall20-.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-sdk-examplesign-out-userfall20-.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14e78515a6caaca8c728affdd8578a5c5f6de27015cbd0d537115cb134209c7a
products:
  - Industry Solutions
---
# SDK Example: Sign Out User (Fall '20)

Use the example SDK code in this topic sign out a user.

```nolang
// Instantiate the input object for signOutUser to specify parameters
const input = digitalCommerce.createSignOutUserInput();

// Invoke authenticateUser API
digitalCommerce
  .signOutUser(input)
  .then(response => {
    Logger.info(
      "Vlocity digital commerce signOutUser: " + JSON.stringify(response)
    );
  })
  .catch(error => {
    Logger.info("signOutUser call failed" + error);
  });

```
