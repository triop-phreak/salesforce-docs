---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7888153a66d7bef67d68872fc079a7874af85ddc954deed7c95085d392043ea2
title: Set Up Postman, Import the Files, and Get the Token
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-set-up-postmanimport-the-filesand-get-the-token.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-set-up-postmanimport-the-filesand-get-the-token.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dd7875c1505081a1333f9e7a4fcb59ad1d821a5f24abca1ee246c65b101f896
products:
  - Industry Solutions
---
# Set Up Postman, Import the Files, and Get the Token

You've configured your environment file and set up a connected app. The next task is to set up Postman and use it to get the session token from the org.

1.  Go to [www.postman.com/downloads](https://www.postman.com/downloads/).

2.  Click **Try the Web Version**.

3.  Enter an **Email**, **Username**, and **Password**, then click Create free account.

4.  Type your name, then click **Continue** twice.

5.  From the Home page, click **Create New**, then click **HTTP Request**.

6.  Click **Import**, drag your collection file into the Import window, and click **Import** in the window.

7.  Click **Import**, drag your environment file into the Import window, and click **Import** in the window.

8.  Click **Collections**, expand **Vlocity Digital Commerce APIs Collection**, and click **SFDC OAuth Username Password**.

9.  Change **No Environment** to the name of the environment you uploaded.

10. Click **Send**. The response looks something like this:

    ```nolang
    {
      "access_token": "xxxxxxxxxxxxxxxxxxxxxxxxxx",
      "instance_url": "https://demo.my.salesforce.com",
      "id": "https://login.salesforce.com/id/.../...",
      "token_type": "Bearer",
      "issued_at": "1632504402777",
      "signature": "wNsUOlj65HMf8vqbDwm8bRnsK"
    }
    ```


**note:** Note: If you create your org in Summer ’23 or later, the OAuth 2.0 username-password flow is blocked by default. To enable the username-password flow, from Setup, select OAuth and OpenID Connect Settings, and select Allow OAuth Username-Password Flows.


11. Save the `access_token` value for use in a subsequent task. [Use the access_token for the session locally](https://blog.postman.com/collaborating-oauth-postman/).

[Make Sure Your IDE Is Configured for Java](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-make-sure-your-ide-is-configured-for-java.md)
