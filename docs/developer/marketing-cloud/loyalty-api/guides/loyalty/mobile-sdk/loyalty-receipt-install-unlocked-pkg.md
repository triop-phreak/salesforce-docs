---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47a77ef7c8da9aae0dfd0c94625e838cd7dc057b6483aa50340351f9ab562d05
title: Install the Loyalty Management Receipt Scanner Kit Unlocked Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-install-unlocked-pkg.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-install-unlocked-pkg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e737f98d9978a2f539939d4634de10b364f2045aed883380840e0149202d40d
products:
  - Loyalty Management
---

# Install the Loyalty Management Receipt Scanner Kit Unlocked Package

Install the Loyalty Management Receipt Scanner Kit unlocked package in the org that contains the loyalty program for members to upload their purchase receipts by using the Loyalty Management mobile app.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management and Receipt Scanning enabled|

1.  From your loyalty org, click [Loyalty Management Receipt Scanner Kit Unlocked Package](https://sf-industries.my.salesforce-sites.com/loyaltyreceiptscanning).

2.  Enter your Salesforce credentials.

3.  Select the audience for your package.

4.  Click **Install**.


After the unlocked package is installed, the Receipt Scanning permission set is automatically assigned to the Experience Cloud users’ of new loyalty program members and Apex classes are automatically run when members upload a receipt. Members can now use the Loyalty Management app on their mobile devices to submit receipts and earn loyalty points.

For existing loyalty program members, you’ve to manually assign the Receipt Scanning permission set to the members’ Experience Cloud users.

