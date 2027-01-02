---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d50d5408f5dcf4a04c77f609a7b1205295c862f70a6247c13dc02f8035824c04
title: Use the Default Connected App Securely
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/auth/sfdx-dev-auth-default-conn-app.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-default-conn-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd6954582a415fa8789efce340a0acf64572a876a5c4756c68e7a3e649e17071
products:
  - Salesforce Platform
---

# Use the Default Connected App Securely

If you authorize an org with the `org login web` command, but don't specify the `--client-id` flag, Salesforce CLI creates a default connected app in the org called `Salesforce CLI`. However, its refresh tokens are set to never expire. As a security best practice, Salesforce recommends that refresh tokens in your org expire after 90 days or fewer. Another security best practice is to set an expiration for the access token to 15 minutes. Similar to refresh tokens, the access token in the default connected app is set to never expire. To continue using this default connected app in a secure way, configure its policies.

**important:** You must be the org administrator to install the default `Salesforce CLI` connected app, which is one of the steps of this task.

1.  Log in to your org.

2.  From Setup, enter `OAuth` in the Quick Find box, then select **Connected Apps OAuth Usage**.

3.  Select the `Salesforce CLI` app and click **Install**. Confirm by clicking **Install** again.

4.  Click **Edit Policies**.

5.  In the OAuth Policies section, for the Refresh Token Policy field, click **Expire refresh token after:** and enter `90 Days` or less.

6.  In the Session Policies section, set **Timeout Value** to `15 minutes`.

7.  Click **Save**.

If you run a CLI command against an org whose refresh token has expired, you get an error. For example:

```nolang
ERROR running org open: Error authenticating with the refresh token due to: expired access/refresh token
```

The `org list` command also displays expired refresh token information in the CONNECTED STATUS column. To continue using the org, reauthorize it with the `org login web` or `org login jwt` command.

Salesforce CLI automatically handles an expired access token by referring to the refresh token.

**See Also**

- [_Salesforce Help_: Connected Apps](https://help.salesforce.com/articleView?id=connected_app_overview.htm)
- [Authorize an Org Using a Browser](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-web-flow.md)
- [Authorize an Org Using the JWT Flow](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-jwt-flow.md)
