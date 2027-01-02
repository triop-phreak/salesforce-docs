---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1183a0173c6bbde15ded5fe3048013a9f11b76729e8d4a4c8c96417e8fddd4db
title: Set Up the Subscriber Org with Client Credentials Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/sf-connect-dev-guide/guides/sf-connect-dev-guide/sf-connect-xorg-set-up-sub-org-cc.md
canonical_url: https://developer.salesforce.com/docs/platform/sf-connect-dev-guide/guide/sf-connect-xorg-set-up-sub-org-cc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ff695aeecbffca257671e2fa8dca1ada32234cc67421b13464908773c4faafc
products:
  - Salesforce Platform
---

# Set Up the Subscriber Org with Client Credentials Flow

Use this option when all users in the subscriber org should see the same data from the publisher org, regardless of who they are. A single service account authenticates on behalf of everyone, so there’s no browser popup and no per-user login required. This is the right starting point for most teams: simpler to set up, fully automated, and well-suited for background integrations and admin-configured pipelines. If you need per-user authentication, see [Set Up the Subscriber Org with Browser Flow (Per-User Authentication)](https://developer.salesforce.com/docs/platform/sf-connect-dev-guide/guide/sf-connect-xorg-set-up-sub-org-bf.md).

## Prerequisites: Set Up the Publisher Org

Before you set up the subscriber org, you must set up the publisher org. Follow the steps in [Set Up the Publisher Org](https://developer.salesforce.com/docs/platform/sf-connect-dev-guide/guide/sf-connect-xorg-set-up-pub-org.md) and be sure that the external client app has the right settings for client credentials authentication.

## Step 1: Create the External Credential

1. From the Quick Find box in Setup, enter Named Credentials, and select **Named Credentials**.
2. From the External Credentials tab, click **New**.
3. Enter these fields:
   - **Label:** Acme_OrderManagement_EC
   - **Name:** Acme_OrderManagement_EC
4. For Authentication Protocol, select **OAuth 2.0**.
5. For Authentication Flow Type, select **Client Credentials with Client Secret Flow**.
6. For Identity Provider URL, enter the publisher org’s My Domain URL \+ /services/oauth2/token. For example, https\://acme-orders.my.salesforce.com/services/oauth2/token.
7. Click **Save**.
8. On the External Credential detail page, scroll to Principals and click **New**.
9. In the Parameter Name field, enter **ClientCredsPrincipal**.
10. Enter these values.
    - **Client ID:** the Consumer Key value that you saved when you created the external client app in the publisher org.
    - **Client Secret:** the Consumer Secret value you saved when you created the external client app in the publisher org.
11. Click **Save**.

## Step 2: Grant Credential Access Using a Permission Set

All users who will query the external objects need a permission set granting access to this external credential's principal. If you skip this step, the Validate and Sync process fails with an "internal server error" that’s actually a permissions failure.

1. From the Quick Find box in Setup, enter Permission Sets, and select **Permission Sets**.
2. Click **New**.
3. Enter a label such as Acme_CrossOrg_Access and click **Save**.
4. From the permission set page, click **External Credential Principal Access**.
5. Click **Edit**.
6. Enable your external credential's principal Acme_OrderManagement_EC \- ClientCredsPrincipal and click **Save**.
7. Click **Manage Assignments** to assign this permission set to yourself and all users who will query external objects.

## Step 3: Create the Named Credential

1. From the Quick Find box in Setup, enter, Named Credentials, and select **Named Credentials**.
2. Click **New**.
3. Enter these fields:
   - **Label:** Acme_CrossOrg_NC.
   - **Name:** Acme_CrossOrg_NC.
   - **URL:** the publisher org's My Domain URL you previously saved.
   - **External Credential:** select the external credential you created, in this case, Acme_OrderManagement_EC.
4. Click **Save**.

## Step 4: Create the External Data Source

1. From the Quick Find box in Setup, enter External Data Sources, and select **External Data Sources**.
2. Click **New External Data Source**.
3. Enter these fields:
   - **External Data Source:** Orders_EDS.
   - **Type:** Salesforce Connect: Cross-Org.
   - **Named Credential:** select the named credential you just created, in this case, Acme_CrossOrg_NC.
   - **Enable Writable External Objects:** optional, select this field if you need to create, edit, or delete records in the publisher org.
4. Click **Save**.

## Step 5: Validate and Sync External Objects

1. On the External Data Source page, click **Validate and Sync**. Salesforce queries the publisher org's schema and lists available objects.
2. Select the Order\_\_c object.
3. Click **Sync**.
4. From the Quick Find box in Setup, enter External Objects, and select **External Objects**. Confirm that the Acme Order external object appears in the list. If you see the Acme Order external object here, the connection works. You'll see live order records in the next section.

![The validate external data sources page that shows the objects from the publisher org](https://developer.salesforce.com/media/sf-connect-dev-guide/sf-connect-xorg-validate-and-sync.png)

Now that you’re connected to the publisher org and can access the order data, see [Display Acme Order Data in Salesforce](https://developer.salesforce.com/docs/platform/sf-connect-dev-guide/guide/sf-connect-xorg-display-order-data.md).
