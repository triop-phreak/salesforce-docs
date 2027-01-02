---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1cf5409a2a9d3873c039d7638648f81fc8fac2eaa7410056bfcbc45eafbbd073
title: Connect the Channel Order App to Salesforce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/coa-import-data.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/coa-import-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c97129986e3a54e9d16608627ad99454d43d35c275cc43de9fb0dc7ca45a0420
products:
  - AppExchange
---

# Connect the Channel Order App to Salesforce

After you receive your service order credentials, connect the Channel Order App (COA) to Salesforce and import your product catalog. Complete this task using the COA’s guided onboarding experience.

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To manage custom apps:|Customize Application|
|To import product data:|COA Admin User|

Your product catalog includes the products that you can sell and the contract terms that apply to your orders. After the connection is configured, Salesforce pushes catalog updates to your org.

## Steps

1.  Launch the COA guided onboarding experience. If the guided onboarding experience is already open, skip these steps.

    1.  Log in to the org where the COA is installed.

    2.  Open the App Launcher.

    3.  In the search field, enter `COA Guided Onboarding`, and then select **COA Guided Onboarding**.

2.  Go to this onboarding task: Connect to Salesforce.

3.  Provide the username, API key, and activation code that you received from Salesforce.

4.  Click **Next**.

    The setup process is finished after the COA imports your product catalog.

5.  To begin using the COA, click **Go to COA Home**.


