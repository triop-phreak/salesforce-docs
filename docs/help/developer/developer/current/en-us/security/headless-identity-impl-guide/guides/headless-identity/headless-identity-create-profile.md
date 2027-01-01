---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 847b8a9746f329559734d4b7ceab48a6d44814213492266b72cc3eac2645e9b0
title: Set Up a Demo Profile for End Users
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/headless-identity-impl-guide/guides/headless-identity/headless-identity-create-profile.md
canonical_url: https://developer.salesforce.com/docs/platform/headless-identity-impl-guide/guide/headless-identity-create-profile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6536a51fc62c47e98936f2eac8110627655e3770f29e88ae14a20f12f40b5b84
products:
  - Security
---

# Set Up a Demo Profile for End Users

For Headless Identity, you use profiles to define how your end users access data in Salesforce. New users are automatically assigned to this profile when they register. Create a demo profile so that you can test your headless login, registration, forgot password, and single sign-on processes as an end user.

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience|
|Available in: **Enterprise**, **Unlimited**, and **Developer** Editions|

Instead of creating a new profile, you can clone an existing standard profile to get all of its preconfigured permissions and access settings. You can then customize the profile as needed. Because you use an Experience Cloud site to call Headless Identity APIs and store user data, your end users must be able to access Experience Cloud. We recommend cloning only these standard profiles so that users can log in via an Experience Cloud site.

-   Customer Community User
-   Customer Community Plus User
-   External Identity User
-   Partner Community User
-   Partner User

For this example, we clone the Customer Community User profile.

1.  From Setup, in the Quick Find box, enter `Profiles`, and then select **Profiles**.

2.  From the profile list, select the checkbox next to Customer Community User.

3.  Click **Clone**.

4.  Name the profile `Headless Demo Profile`.

5.  Save your changes.


