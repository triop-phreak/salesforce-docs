---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fe51c5cc767d45ab5ede58168f53cb29478ff70f29216b061f640c626191734
title: "Error: The consumer key is already taken"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/troubleshoot/sfdx-dev-troubleshoot-consumer-key-taken.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-troubleshoot-consumer-key-taken.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4611f167992aa071eb5212f4b6eb9e0e3d79019e1dd45eea8e366385f391529
products:
  - Salesforce Platform
---

# Error: The consumer key is already taken

Let’s say you run `project retrieve start` on an org in which you’ve created a connected app. When you try to deploy the retrieved source to a different org, the deploy fails with the error `The consumer key is already taken`. What happened?

Connected apps include a consumer key that a website or app uses to identify itself to Salesforce. Consumer keys must be unique across the entire Salesforce ecosystem. When you try to deploy the retrieved (and unchanged) source file associated with the connected app to a new org, the deploy fails due to duplicate consumer keys.

You have a few options to work around this problem.

- Remove the connected app source file from your project before you deploy your source to the new org. As a result, the connected app isn’t created. The connected app source file is named something like `force-app/main/default/connectedApps/MyConnApp.connectedApp-meta.xml`.
- Update the file for the connected app and change the value of the `<consumerKey>` element to a unique value. Here’s a snippet of a sample connected app file that shows the `<consumerKey>` element.

  ```nolang
  <?xml version="1.0" encoding="UTF-8"?>
  <ConnectedApp xmlns="http://soap.sforce.com/2006/04/metadata">
      <contactEmail>john@doecompany.com</contactEmail>
      <contactPhone>5556789</contactPhone>
      <label>MyConnApp</label>
      <oauthConfig>
          <callbackUrl>http://localhost:1717/OauthRedirect</callbackUrl>
          <consumerKey>3MVG9PG9sFc71i9n55UWbx2</consumerKey>
          <isAdminApproved>false</isAdminApproved>
  ...
  ```

**See Also**

- [_Salesforce Help_: Connected Apps](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_overview.htm&type=5)
