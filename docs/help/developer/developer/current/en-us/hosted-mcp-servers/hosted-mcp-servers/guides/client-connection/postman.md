---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 434e80dcc1cbc5639780c9c0ea4958e95f6acc8fa7b5a10277de985d46803697
title: Configure Postman
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/client-connection/postman.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/postman.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e329561c538f6de7d61c41c4ab76075cb4b12e010599e5639ef81208bdac1eb3
products:
  - Salesforce Platform
---
# Configure Postman

Postman can be configured to authenticate with the Salesforce hosted MCP server using OAuth 2.0 with PKCE (Proof Key for Code Exchange).

## Setup Steps

1. Open Postman and create a new request.

2. Click the icon next to the label **Untitled Request** and select **MCP**.

3. In the main text input below the Untitled Request label, switch the dropdown value from **STDIO** to **HTTP** and paste the URL of your chosen MCP server.

   **Server URL format:**

   - For a **All production orgs**: `https://api.salesforce.com/platform/mcp/v1/<SERVER-NAME>`
   - For **sandbox or scratch orgs**: `https://api.salesforce.com/platform/mcp/v1/sandbox/<SERVER-NAME>`

   If your org blocks logins from `login.salesforce.com` or `test.salesforce.com`, use the My Domain URL format instead. See [Find Your Server URL](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/server-urls.md).

   **Example:** To use the `platform/sobject-all` server in a sandbox org:

   ```
   https://api.salesforce.com/platform/mcp/v1/sandbox/platform/sobject-all
   ```

4. Navigate to the **Authorization** tab.

5. Set **Auth Type** to **OAuth 2.0**.

6. Set **Add authorization data to** to **Request Headers**.

7. Click **Configure New Token** in the right-hand pane and enter the following values:

   - **Token Name**: Enter a descriptive name (example: `Postman Sandbox`)
   - **Header Prefix**: Enter `Bearer`
   - **Grant Type**: Select **Authorization Code (With PKCE)**
   - **Callback URL**: Leave the callback URL in place, and make sure that it matches the Redirect URL that you entered when you registered your agent

     - Desktop Postman: `https://oauth.pstmn.io/v1/callback`
     - Web browser Postman: `https://oauth.pstmn.io/v1/browser-callback`
     - Check the box for **Authorize using browser**

   - **Auth URL**: Enter the authorization URL based on org type:

     - Production orgs: `https://login.salesforce.com/services/oauth2/authorize`
     - Sandbox/scratch org: `https://test.salesforce.com/services/oauth2/authorize`

   - **Access Token URL**: Enter the token URL based on org type:

     - Production orgs: `https://login.salesforce.com/services/oauth2/token`
     - Sandbox/scratch org: `https://test.salesforce.com/services/oauth2/token`

     > **Note:** If your org blocks logins from `login.salesforce.com` or `test.salesforce.com`, replace the host in the **Auth URL** and **Access Token URL** with your org's My Domain URL. For example, use `https://mycompany.my.salesforce.com/services/oauth2/authorize` and `https://mycompany.my.salesforce.com/services/oauth2/token`. To find your My Domain URL, from Setup, in the Quick Find box, enter **My Domain**, select **My Domain**, and then copy the value in **Current My Domain URL**.

   - **Client ID**: Paste the consumer key that you copied from your registered agent
   - **Client Secret**: Leave this blank (PKCE enables you to omit the client secret)
   - **Code Challenge Method**: Select **SHA-256**
   - **Code Verifier**: Leave blank (automatically generated)
   - **Scope**: `mcp_api refresh_token`
   - **State**: Leave blank
   - **Client Authentication**: Select **Send client credentials in body**

8. Click **Get New Access Token**. A browser window opens for Salesforce authentication.

9. Log in with your Salesforce credentials if needed, and authorize the application when prompted.

   > **Note:** You may need to enable pop-up windows in your browser.

10. When you return to Postman, click the **Use Token** button if presented with the Manage Access Tokens modal window so that Postman can capture and use the token.

## Next Steps

You can now test the connection to the MCP server using Postman's request features. See [Testing with Postman](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/testing/postman-testing.md) for examples.
