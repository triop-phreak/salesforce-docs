---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81de5403e602ed9413817789aee351c2e83eb1cb0f7b926dc9f0b5b61ac6e40c
title: Display Acme Order Data in Salesforce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/sf-connect-dev-guide/guides/sf-connect-dev-guide/sf-connect-xorg-display-order-data.md
canonical_url: https://developer.salesforce.com/docs/platform/sf-connect-dev-guide/guide/sf-connect-xorg-display-order-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 791e466679c33081cf95c15876d4c76d92d755453054db34e652289268d89064
products:
  - Salesforce Platform
---

# Display Acme Order Data in Salesforce

After you complete the validate and sync in either the client credentials or the browser flow authentication, the Order\_\_x external object exists in your subscriber org, but nobody can access it yet. In this section, you link each order to its customer's Account record and add an Orders related list to the Account page layout. Service agents then see a customer's orders in real time, without leaving the Account page.

The steps are the same for both authentication flows.

## Step 1: Create an Indirect Lookup Relationship

The publisher org's Order\_\_c custom object uses Customer_Email\_\_c to identify the customer who placed the order. Create a matching field on Account in the subscriber org to create a relationship between the subscriber Account object and the publisher Order object.

1. In the subscriber org, go to Setup, open Object Manager, click **Account**, then click **Fields & Relationships** and click **New**.
2. Select **Email** as the data type, then click **Next**.
3. For Field Label, enter **Customer Email**. The Field Name defaults to Customer_Email, and the API name defaults to Customer_Email\_\_c.
4. Select **Unique** and **External ID**. The indirect lookup requires an External ID field, and Unique means no two accounts can share an email. Click **Next**.
5. Click **Next** to accept the field-level security defaults, click **Next** again to keep the page layout defaults, then click **Save**.
6. Create a test account. From the App Launcher, open **Accounts** and click **New** (you can also edit an existing account).
   - Enter an Account Name, for example Riley Chen.
   - For Customer Email, enter an email that matches the Customer Email on an order in the publisher org, for example, riley.chen@acme.com.
7. Click **Save**.
8. Repeat for each customer whose orders you want to see. Use a different email on each account. An order appears only on an account that has a matching Customer Email.
9. From Setup, in the Quick Find box, enter **External Objects**, then select **External Objects**.
10. Click **Acme Order**.
11. Next to the Customer_Email\_\_c field, click **Edit**.
12. Click **Change Field Type**.
13. Set these fields:
    - **Data Type:** Indirect Lookup Relationship
    - **Related To:** Account
    - **Target Field:** Customer_Email\_\_c
14. Click **Save**.

## Step 2: Add the Orders Related List to the Account Page

1. From Setup, in the Quick Find box, enter Object Manager, then select **Object Manager**.
2. Click the **Account** object.
3. Click **Page Layouts**, then click **Account Layout**.
4. In the layout editor, find Orders in the Related Lists palette.
5. Drag **Orders** to the Related Lists section of the layout.
6. Click **Save**.

## Step 3: View Live Order Data

Open an Account record where the Customer Email value matches an Acme Order email value. The Orders related list shows live order data fetched in real time from the publisher org.

![The Account page with the Orders related list that contains the orders from the publisher org](https://developer.salesforce.com/media/sf-connect-dev-guide/sf-connect-xorg-orders-related-list.png)

**Note:** Data is fetched at page load via a live callout to the publisher org. Records don’t appear if the named credential loses authentication or the callout times out. No copy of the data is stored in Salesforce.
