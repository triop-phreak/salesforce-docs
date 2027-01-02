---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f5f504a87a9f90ae7facd07874606db18222814ce6c537c039a5eae87246a38
title: Display Customers in the Channel Order App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/coa-upgrade-customers-tab.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/coa-upgrade-customers-tab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b7cb1ece0003e2a9157d87a0b14bc2dfcb9045f7f688e50c2de68fa38b70a2c
products:
  - AppExchange
---

# Display Customers in the Channel Order App

If you’re upgrading to Channel Order App (COA) v2 and later, create a custom tab to display customer information in the app.

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To create and edit custom tabs:|Customize Application|

## Steps

1.  Log in to the org where the COA is installed.

2.  From Setup, enter `Tabs` in the Quick Find box, then click **Tabs**.

3.  In the Custom Object Tabs related list, click **New**.

4.  Specify values for the following fields. Leave the other fields as is.

    |Field|Value|
    |-----|-----|
    |Object|**Customer**|
    |Tab Style|Select your preferred tab style|

5.  Click **Next**.

6.  Select the user profiles for which the tab is available, and click **Next**.

7.  Add the tab to the Partner Order custom app.

8.  Click **Save**.


