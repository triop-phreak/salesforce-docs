---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c98f0978a0472b9fd8dd8c2bf0905ba033a1d694bc7e7bbb5587f749ec877f2b
title: Set Up the Subscriber Org with Browser Flow (Per-User Authentication)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/sf-connect-dev-guide/guides/sf-connect-dev-guide/sf-connect-xorg-set-up-sub-org-bf.md
canonical_url: https://developer.salesforce.com/docs/platform/sf-connect-dev-guide/guide/sf-connect-xorg-set-up-sub-org-bf.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fdcf19a0a90fb14b275d9d21b1f86d941fdaf306b5a845b04c370022c16038b
products:
  - Salesforce Platform
---

# Set Up the Subscriber Org with Browser Flow (Per-User Authentication)

Use this option when users in the subscriber org should see only records in the publisher org that they're authorized to access. Each user completes a one-time browser login to the publisher org, and subsequent data requests run under their individual OAuth token. This authentication method is the right choice for regulated industries, compliance-sensitive data, or any scenario where a shared service account would create audit or access control issues.

## Prerequisites: Set Up the Publisher Org

Before you set up the subscriber org, you must set up the publisher org. Follow the steps in [Set Up the Publisher Org](https://developer.salesforce.com/docs/platform/sf-connect-dev-guide/guide/sf-connect-xorg-set-up-pub-org.md) and be sure that the external client app has the right settings for browser flow authentication.

## Step 1: Create an External Auth Identity Provider (XIDP) in the Subscriber Org

XIDP has been available since the Summer ’26 release and is the recommended auth provider method going forward. If your org uses auth providers, skip to Step 1 (Auth Provider Variant):

1. From the Quick Find box in Setup, enter Named Credentials, and select **Named Credentials**.
2. Click the **External Auth Identity Providers** tab and click **New**.
3. Enter a **Label** and a **Name**, for example, Acme_BrowserFlow_XIDP.
4. Enter these fields:
   - **Authentication Protocol:** OAuth 2.0
   - **Flow Type:** Authorization Code (Browser Flow).
5. Enter these values.
   - **Client ID:** the Consumer Key value you saved when you created the external client app in the publisher org.
   - **Client Secret:** the Consumer Secret value you saved when you created the external client app in the publisher org.
6. For the **Authorize Endpoint URL**, enter the publisher org’s My Domain URL \+ /services/oauth2/authorize. For example, https\://acme-orders.my.salesforce.com/services/oauth2/authorize.
7. For the **Token Endpoint URL**, enter the publisher org’s My Domain URL \+ /services/oauth2/token. For example, https\://acme-orders.my.salesforce.com/services/oauth2/token.
8. Select **Use Proof Key for Code Exchange (PKCE) Extension**. The external client app requires PKCE for browser flow, so without it authentication fails with a "missing required code challenge" error.
9. Click **Save**.
10. Copy the Callback URL from the saved XIDP.
11. Go back to the publisher org and open the external client app. On the Settings tab, under OAuth Settings, replace the placeholder **Callback URL** with the saved value.

## Step 1: (Auth Provider Variant) Create an Auth Provider in the Subscriber Org

1. From the Quick Find box in Setup, enter Auth Providers, and select **Auth Providers**.
2. Click **New**.
3. For Provider Type, select **Salesforce**.
4. Set these fields:
   - **Name:** Acme_AuthProvider
   - **Consumer Key:** the Consumer Key value you saved when you created the external client app in the publisher org.
   - **Consumer Secret:** the Consumer Secret value you saved when you created the external client app in the publisher org.
5. For the **Authorize Endpoint URL**, enter the publisher org’s My Domain URL \+ /services/oauth2/authorize. For example, https\://acme-orders.my.salesforce.com/services/oauth2/authorize
6. For the **Token Endpoint URL**, enter the publisher org’s My Domain URL \+ /services/oauth2/token. For example, https\://acme-orders.my.salesforce.com/services/oauth2/token
7. Select **Use Proof Key for Code Exchange (PKCE) Extension**. The external client app requires PKCE for browser flow, so without it authentication fails with a "missing required code challenge" error.
8. Click **Save**. Copy the Callback URL from the saved auth provider.
9. Go back to the publisher org, and open the external client app. On the Settings tab, under OAuth Settings, replace the placeholder **Callback URL** with the saved value.

## Step 2: Create the External Credential

1. From the Quick Find box in Setup, enter Named Credentials, and select **Named Credentials**.
2. From the External Credentials tab, click **New**.
3. Enter these fields:
   - **Label:** Acme_BrowserFlow_EC
   - **Name:** Acme_BrowserFlow_EC
4. For Authentication Protocol, select **OAuth 2.0**.
5. For Authentication Flow Type, select **Browser Flow**.
6. For Identity Provider, select the XIDP or auth provider you created in Step 1\.
7. Click **Save**.
8. On the External Credential detail page, scroll to Principals and click **New**.
9. In the Parameter Name field, enter **ClientCredsPrincipal**.
10. For Identity Type, select **Named Principal**.
11. Click **Save**.

## Step 3: Grant Credential Access Using a Permission Set

All users who will query the external objects need a permission set granting access to this external credential's principal. If you skip this step, the Validate and Sync process fails with an "internal server error" that’s actually a permissions failure.

1. From the Quick Find box in Setup, enter Permission Sets, and select **Permission Sets**.
2. Click **New**.
3. Enter a label such as Acme_CrossOrg_BrowserFlow and click **Save**.
4. From the permission set page, click **External Credential Principal Access**.
5. Click **Edit**.
6. Enable your external credential's principal Acme_BrowserFlow_EC \- ClientCredsPrincipal and click **Save**.
7. Click **Manage Assignments** to assign this permission set to yourself and all users who will query external objects.

## Step 4: Create the Named Credential

1. From the Quick Find box in Setup, enter, Named Credentials, and select **Named Credentials**.
2. Click **New**.
3. Enter these fields:
   - **Label:** Acme_CrossOrg_BF_NC.
   - **Name:** Acme_CrossOrg_BF_NC.
   - **URL:** the publisher org's My Domain URL you previously saved.
   - **External Credential:** select the external credential you created, in this case, Acme_BrowserFlow_EC.
4. Select **Generate Authorization Header**.
5. Click **Save**.

## Step 5: Authenticate Via a Browser

Sign in to the publisher org once so the named principal gets an OAuth token.

1. From the Quick Find box in Setup, enter Named Credentials, and select **Named Credentials**.
2. Click the **External Credentials** tab, then click the external credential you created in Step 2\.
3. In the Principals section, find your named principal. From the dropdown menu on its row, select **Authenticate**.
4. In the browser window that opens, log in to the publisher org as a user with API access and read access to Order\_\_c, then click **Allow**.
5. Back on the external credential page, confirm that the principal's Authentication Status is **Configured**.

## Step 6: Create the External Data Source

1. From the Quick Find box in Setup, enter External Data Sources, and select **External Data Sources**.
2. Click **New External Data Source**.
3. Enter these fields:
   - **External Data Source:** Orders_EDS.
   - **Type:** Salesforce Connect: Cross-Org.
   - **Named Credential:** select the named credential you just created, in this case, Acme_CrossOrg_BF_NC.
   - **Enable Writable External Objects:** optional, select this field if you need to create, edit, or delete records in the publisher org.
4. Click **Save**.

## Step 7: Validate and Sync External Objects

1. On the External Data Source page, click **Validate and Sync**. Salesforce queries the publisher org's schema and lists available objects.
2. Select the Order\_\_c object.
3. Click **Sync**.
4. From the Quick Find box in Setup, enter External Objects, and select **External Objects**. Confirm that the Acme Order external object appears in the list. If you see the Acme Order external object here, the connection works.

![The validate external data sources page that shows the objects from the publisher org](https://developer.salesforce.com/media/sf-connect-dev-guide/sf-connect-xorg-validate-and-sync.png)

Now that you’re connected to the publisher org and can access the order data, see [Display Acme Order Data in Salesforce](https://developer.salesforce.com/docs/platform/sf-connect-dev-guide/guide/sf-connect-xorg-display-order-data.md).
