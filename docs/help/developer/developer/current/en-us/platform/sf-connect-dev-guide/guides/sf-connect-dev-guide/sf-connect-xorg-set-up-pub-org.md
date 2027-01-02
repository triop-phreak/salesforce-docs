---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bc4c979e24a47aac435bdf2de36cfa7456ae27dcdae5d366871a47d8109c0a3
title: Set Up the Publisher Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/sf-connect-dev-guide/guides/sf-connect-dev-guide/sf-connect-xorg-set-up-pub-org.md
canonical_url: https://developer.salesforce.com/docs/platform/sf-connect-dev-guide/guide/sf-connect-xorg-set-up-pub-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a97b6db8a93a7e07dcdf821d3030df054643f65738808e94ca6a302e6293c7d3
products:
  - Salesforce Platform
---

# Set Up the Publisher Org

The publisher org owns the data that you want to expose. In this example, the publisher org is the Acme Order Management org, which stores order data as records in the Order\_\_c custom object. In the subscriber org, Acme Service Cloud, that custom object appears as a single external object, Order\_\_x. Its records are fetched in real time from the publisher org, not copied.

This example uses an Order\_\_c custom object to keep the configuration simple. The cross-org adapter works with standard objects too, including Order, Account, and Case. You can sync any object that the “run-as” user can access in the publisher org.

## Step 1: Create the Order Custom Object

1. From Setup, use the Quick Find box to find and select **Object Manager**.
2. Click **Create**, then select **Custom Object**.
3. Set these fields:
   - **Label:** Acme Order
   - **Plural Label:** Acme Orders
   - **Object Name:** Order
   - **Record Name:** Order Name
   - **Data Type:** Text
4. Under Object Creation Options, select **Launch New Custom Tab Wizard after saving this custom object**.
5. Click **Save**.
6. In the tab wizard, choose a tab style, keep **Default On** for profiles, and add the tab to your app.
7. Save your changes.

## Step 2: Add Fields to the Order Object

From the Acme Order custom object detail page, click **Fields & Relationships**, then click **New** to create each of these fields.

| Field Label        | Data Type | Field Properties and Values                                                                                                      |
| :----------------- | :-------- | :------------------------------------------------------------------------------------------------------------------------------- |
| Order Number       | Text(20)  | Select **External ID** and **Unique**                                                                                            |
| Status             | Picklist  | Select **Enter values, with each value separated by a new line** and enter these values: New, Processing, Shipped, and Delivered |
| Amount             | Currency  |                                                                                                                                  |
| Expected Ship Date | Date      |                                                                                                                                  |
| Customer Email     | Email     |                                                                                                                                  |

## Step 3: Add Sample Records

From the App Launcher, open Acme Orders, and create these five records. Customer Email is the foreign key used to link orders to Account records in the subscriber org.

| Order Name and Order Number | Status     | Amount | Expected Ship Date | Customer Email      |
| :-------------------------- | :--------- | :----- | :----------------- | :------------------ |
| ORD-1001                    | New        | 250    | 9/4/2026           | riley.chen@acme.com |
| ORD-1002                    | Processing | 890    | 10/12/2026         | sam.wright@acme.com |
| ORD-1003                    | Delivered  | 12,500 | 9/28/2026          | riley.chen@acme.com |
| ORD-1004                    | New        | 3,100  | 10/20/2026         | alex.park@acme.com  |
| ORD-1005                    | Shipped    | 750    | 10/8/2026          | sam.wright@acme.com |

![Acme orders in the publisher org](https://developer.salesforce.com/media/sf-connect-dev-guide/sf-connect-xorg-pub-orders.png)

## Step 4: Configure the External Client App (ECA)

This step enables OAuth between the publisher and subscriber orgs. Without it, the subscriber can't authenticate.

Before you start, decide which subscriber authentication flow you'll use: client credentials (a shared service account) or browser flow (each user logs in). The external client app settings differ based on the subscriber authentication method.

One external client app can serve both types of authentication. If you already created this app for one type of authentication, open it and edit it instead of creating a new app. These steps include settings for both types of authentication.

1. From the Quick Find box in Setup, enter **External Client App Manager**, then click **External Client App Manager**.
2. Click **New External Client App**.
3. Enter these fields:
   - **App Name:** Acme_OrderManagement
   - **Contact Email:** your admin email
4. Expand the API (Enable OAuth Settings) section, select **Enable OAuth**, and enter these fields:
   - **Callback URL:** Enter https\://login.salesforce.com/services/oauth2/callback. This field is required to save, but client credentials authentication doesn't use it. For browser flow authentication, you replace this URL with the real URL when you configure subscriber browser flow authentication.
   - **Scopes:** For client credentials authentication, select Full access (full) and Manage user data via APIs (api). For browser flow authentication, select Manage user data via APIs (api) and Perform requests at any time (refresh_token, offline_access). If one app serves both authentication methods, select all three scopes.
5. Under Flow Enablement, select the flow you're using. For client credentials, select **Enable Client Credentials Flow**, review the message, and click **OK**. For Browser Flow, select **Enable Authorization Code and Credentials Flow**. If one app serves both flows, select both.
6. Click **Create**.
7. If your subscriber is using Client Credentials authentication:
   - Click the **Policies** tab, then click **Edit**. Expand OAuth Policies and under OAuth Flows and External Client App Enhancements, select **Enable Client Credentials Flow**.
   - For **Run As**, select a user in the publisher org that has API access. The external credential runs as this user.
8. Click **Save**.
9. Click the **Settings** tab, expand OAuth Settings, and copy and save the Consumer Key and Consumer Secret. You'll need these values when you set up the subscriber org.

![The external client app OAuth settings](https://developer.salesforce.com/media/sf-connect-dev-guide/sf-connect-xorg-pub-oauth-settings.png)

## Step 5: Copy and Save the Publisher Org's My Domain URL

From Setup, in the Quick Find box, enter **My Domain**, then select **My Domain**. Copy the value in the Current My Domain URL field and add the prefix “https\://.” This URL is used as the named credential URL in the subscriber org. For example, https\://acme-orders.my.salesforce.com.
