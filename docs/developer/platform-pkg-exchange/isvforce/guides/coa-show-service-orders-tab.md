---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd9ad7836781237d80906366c3f4fabc51d3b4d04cb4460b30bdde2d56f8c094
title: Display Service Orders in the Channel Order App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/coa-show-service-orders-tab.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/coa-show-service-orders-tab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d5ac0bf7a5b64aec385890e6b96a158552311e6305e89591a0d8c0ee0efe353
products:
  - AppExchange
---

# Display Service Orders in the Channel Order App

If you’re upgrading to Channel Order App (COA) v2 and later, remove the existing Orders tab and replace it with the new Service Orders tab.

## Before You Begin

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic and Lightning Experience|
|Available in: **Enterprise**, **Performance**, and **Unlimited** Editions|

|User Permissions Needed| |
|-----------------------|--|
|To manage custom apps:|Customize Application|

## Steps

1.  Log in to the org where the COA is installed.

2.  From Setup, enter `App Manager` in the Quick Find box, then click **App Manager**.

3.  For Partner Order, click (![The dropdown list icon](https://developer.salesforce.com/docs/media/coa_dropdown_icon.png)) and select **Edit**.

4.  From the Selected Tabs list, remove **Orders**.

5.  Add **Service Orders** to the Selected Tabs list.

6.  Click **Save**.


