---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f619be5e9a5eefd3efc04e8b42e22660f6e99d4e6dc79a55411ed05c7bb53ff
title: "Headless Registration and Headless Login Flows: Get User Info"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/headless-identity-impl-guide/guides/headless-identity/headless-identity-postman-getuserinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/headless-identity-impl-guide/guide/headless-identity-postman-getuserinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90ffa51ab03633ea20d2cd6e23761cb09172c1273aa08c071ac724ad2b2b8ce8
products:
  - Security
---

# Headless Registration and Headless Login Flows: Get User Info

Both headless registration and headless login are built on the Authorization Code and Credentials Flow, where you exchange an authorization code for an access token. After your app receives the access the token, the next step is processing it and creating the user session. This example walks you through calling the User Info endpoint to confirm that the login was successful and to provide the user information required for your app to create a session. You can use this example for both headless registration and headless login.

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience|
|Available in: **Enterprise**, **Unlimited**, and **Developer** Editions|

1.  From the Headless Identity API Demo folder in Postman, select **Get User Info**.

    Note the location of the POST request. It’s the `/services/oauth2/userinfo` endpoint on your Experience Cloud site.

2.  To see the headers, click **Headers**. The request for User Info includes these headers and values.


    -   An `Authorization` header with the value `Bearer <Token>`
    -   A `Content-Type` header set to `application/json`
3.  For the `Authorization` header, replace `<token>` with the access token that you received during headless registration or headless login, depending on which process you’re testing.

4.  To send the request to the User Info endpoint, click **Send**.

    If the login was successful, you get a response containing information about the user.


