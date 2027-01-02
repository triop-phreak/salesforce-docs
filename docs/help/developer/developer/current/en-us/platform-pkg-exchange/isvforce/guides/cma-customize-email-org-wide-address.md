---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b50099c8efb938a1bef26794be571c5bfaadfa374ab93efa3a9bf8f0475902d
title: Use an Organization-Wide Address on a Notification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/cma-customize-email-org-wide-address.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/cma-customize-email-org-wide-address.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b271b067d18cac281b6acd022ebeb7491c88ca17b4cf5f92e496c5ce755b3c0e
products:
  - AppExchange
---

# Use an Organization-Wide Address on a Notification

By default, notifications sent by the Checkout Management App (CMA) include a generic email address in the From field. But what if you want to include contact information for a specific team at your company, like support or billing? You can specify an organization-wide address on a notification so that customer replies are directed to the right people at your company.

**Audience:** ISV Partners Using the Checkout Management App

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To enable, disable, or customize notifications:|CMA Admin User|
|To configure organization-wide addresses:|Modify All Data|

Suppose that your company’s refund inquiries are fielded by a billing specialist whose email address is `billing@example.com`. Let’s step through how to add this email address to the Refund Notification template so that customers know who to contact if they have questions.

## Steps

1.  Log in to the org where the CMA is installed.

2.  Create an organization-wide email address.

    1.  From Setup, enter `Organization-Wide Addresses` in the Quick Find box, and then click **Organization-Wide Addresses**.

    2.  Click **Add**.

    3.  For the display name, enter a word or phrase that users who receive the email see as the sender. For this example, enter `Billing Support`.

    4.  Enter an email address. For this example, enter `billing@example.com`.

    5.  Choose which profiles can use the address. For this example, enable the address for all profiles.

    6.  Click **Save**.

3.  Add the organization-wide email address to the notification template.

    1.  From Setup, enter `Email Alerts` in the Quick Find box, and then click **Email Alerts**.

    2.  Find the notification template that you want to update, and then click **Edit**. For this example, choose the Refund Customer Notification template.

    3.  For From Email Address, choose an organization-wide email address. For this example, choose `"Billing Support" <billing@example.com>`.

4.  Click **Save**.


