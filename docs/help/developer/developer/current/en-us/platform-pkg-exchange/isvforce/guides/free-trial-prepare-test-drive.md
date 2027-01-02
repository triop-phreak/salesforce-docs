---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74315d1851b91e428073bc7562c30165b84f851a655230a459fe7468fa21b446
title: Prepare Your Test Drive Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/free-trial-prepare-test-drive.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/free-trial-prepare-test-drive.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9a86aa658920368746e74a71f52fc8ccd23e93d70c2117de48a35117882a9eb
products:
  - AppExchange
---

# Prepare Your Test Drive Org

Prepare your test drive org by installing your solution and configuring the evaluation user.

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To install your solution and customize your test drive org:|Customize Application|

Secure your test drive org by:

-   Removing any sensitive data from your test drive org.
-   Ensuring that each password you specify for the admin and evaluation test accounts is unique.
-   Setting up multi-factor authentication for admin account logins.
-   Deleting the test drive org if you disable test drives on a listing.

When your potential customers click **Test Drive** on your AgentExchange listing, they’re automatically logged in to your listing’s test drive org. To facilitate this login process from behind the scenes, set up an evaluation user.

## Steps

**Set up the Eval Test user**

1. Log in to your test drive org.
2. Install your solution.
3. From Setup, in the Quick Find box, enter `Users`, and then select **Users**. Edit the Eval Test user.
4. Confirm that the Test Drive Eval Profile is assigned to the user.
5. For the email address, enter your own email address with `+evaluser` appended. For example, `johndoe+evaluser@example.com`.
6. Wait for the confirmation email.
7. Reset the Eval Test user's password.

**Grant API login access**

8. Give the Eval Test user the API login access that the test drive login flow requires. Two settings are required: the org-level **Enable SOAP API login()** setting and the **Use Any API Auth** user permission.
    1. From Setup, in the Quick Find box, enter `User Interface`, and then select **User Interface**. Select **Enable SOAP API login()**, and then save your changes.
    2. From Setup, in the Quick Find box, enter `Profiles`, and then select **Profiles**. Open the **Test Drive Eval Profile**, edit its system permissions, enable **Use Any API Auth**, and then save your changes. You can assign this permission only to users whose license supports it.

    **note:** If your org restricts `login()` access to users with the Use Any API Auth permission, the Eval Test user must have that permission, or the login fails with an `INSUFFICIENT_ACCESS` error. For background, see [Restricting login() access](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_login.htm) in the SOAP API Developer Guide.

**Finalize the Eval Test user's access**

9. Complete any other configuration that the Eval Test user requires. For example, enable read-only access to your solution's custom Apex classes or Lightning components.
10. Confirm that the Eval Test user has only the access they need, including read-only access to your test drive org and minimal access to objects.


## Next Steps

Connect your fully configured test drive org to your AgentExchange listing.

