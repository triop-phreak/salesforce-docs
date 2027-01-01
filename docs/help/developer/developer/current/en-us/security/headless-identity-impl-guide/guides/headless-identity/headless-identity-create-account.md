---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1d0d6d20353ee9bf29e43160f12779a96db85bd86340a8e7a3ed11aa8b547e4
title: Create an Account for End Users
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/headless-identity-impl-guide/guides/headless-identity/headless-identity-create-account.md
canonical_url: https://developer.salesforce.com/docs/platform/headless-identity-impl-guide/guide/headless-identity-create-account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 571a09fdb4a3f51e7763110a29ef093a15bdbc121e9927ccc4d383ee1064e306
products:
  - Security
---

# Create an Account for End Users

You must use an account to store information about your end users, including their contact records. For Headless Identity, you reference the account in your Apex registration handlers. When new users log in via an authentication provider or sign up directly through your site, they’re added as contacts.

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience|
|Available in: **Enterprise**, **Unlimited**, and **Developer** Editions|

Salesforce supports two types of accounts: business accounts, which store information about organizations, and person accounts, which store information about individuals. For this example, you use a business account to keep all your end-user records in one place.

1.  From the App Launcher, find and select **Accounts**.

2.  Click **New**.

3.  For the Account Name, enter `My Account`.

    You can leave the rest of the details blank.

4.  Save your new account.


