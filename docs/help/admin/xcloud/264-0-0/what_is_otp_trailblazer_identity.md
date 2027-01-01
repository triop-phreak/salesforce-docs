---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f180e1b3013205c78180fb23afc8e8dde3bd35e184aa47c316e287c7ef01fae3
title: Trailblazer Single-Use Codes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/what_is_otp_trailblazer_identity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.what_is_otp_trailblazer_identity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0781a1abf7b309c03e8ded887c79e7aaddbe06ec30fba0d9b7ccda619a5a87b
description: A Trailblazer account provides the ability to sign up and log in using an email address, without creating a password. Trailblazer verifies your identity by using a single-use code.
products:
  - Cross Cloud
release: "264"
---
# Trailblazer Single-Use Codes

A Trailblazer account provides the ability to sign up and log in using an email address, without creating a password. Trailblazer verifies your identity by using a single-use code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-trailblazer_identity-264-0-0-production-enus/2aa434f6-b0cb-4897-96e6-78c76422908c/images/icon_note.png)

Note A Trailblazer account is available to AppExchange, Commerce Cloud Developer Center, Events, IdeaExchange, Salesforce Help, Salesforce+, Trailblazer Community, Trailhead users, and Partner Community.

Trailblazer always verifies your identity when you log in to your account. When you use an email address to log in, you don't use a password, like you do on many other sites. A single-use code is sent to your email address, and you use it to complete your login. You have one less password to remember, and you never have to reset your password or contact support because you forgot it.

Signing up with email means:

- You never set a password.
- You never set a username.
- Each time you log in, you receive a single-use code sent to your email.

Single-use codes can be used only one time. And they expire 30 minutes from the time sent, so don’t let that email sit around, unopened.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-trailblazer_identity-264-0-0-production-enus/2aa434f6-b0cb-4897-96e6-78c76422908c/images/icon_note.png)

Note If you didn’t receive your code, check your spam folder. If you sent it to a work email address, your company could have blocked it. To check, try sending a code to a personal email address.

## Verify Your Identity with Trailblazer

When you sign up or log in to your account using an email address, Trailblazer verifies your identity with a single-use code. When you have an unverified email address or social associated with your account, Trailblazer prompts you to verify it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-trailblazer_identity-264-0-0-production-enus/2aa434f6-b0cb-4897-96e6-78c76422908c/images/icon_note.png)

Note A Trailblazer account is available to AppExchange, Commerce Cloud Developer Center, Events, IdeaExchange, Salesforce Help, Salesforce+, Trailblazer Community, Trailhead users, and Partner Community.

Link all your Salesforce orgs to one Trailblazer account. Then, you can easily manage support for each of those Salesforce orgs in one place.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-trailblazer_identity-264-0-0-production-enus/2aa434f6-b0cb-4897-96e6-78c76422908c/images/icon_note.png)

Note For Partners accessing the Partner Community, use the Trailblazer login credentials for your Salesforce Partner company.

Signing up or logging in to Trailblazer with an email address means that you never set a password. Instead, you verify your identity with a single-use code sent to your email address. Let’s walk through the steps for using a single-use code.

1. Go to Sign Up or Log In.
2. Enter your email address. Trailblazer sends a single-use code to that address.
3. Using a new tab or browser window, open your email account and retrieve the single-use code.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-trailblazer_identity-264-0-0-production-enus/2aa434f6-b0cb-4897-96e6-78c76422908c/images/icon_note.png)
    
    Note It takes a few minutes to arrive. If it doesn’t arrive shortly, check your spam folder.
4. Return to the Trailblazer Enter Your Single-Use Code screen, and enter the code.

That’s all there’s to it—you’re logged in!

If you can‘t access the email account that is associated with your Trailblazer account to get the single-use code, and you have no other login method available, contact Customer Support. And after you’re back in, add another login method to your account settings so you don’t get locked out again.

To stop getting the single-use code from your email every time you log in, go to your account settings page and add a login method other than email. It can be a Salesforce, MuleSoft, Tableau, Google, or LinkedIn login. Then, use that login method instead of email.

To keep your account secure, Trailblazer prompts you to verify any unverified connected product logins, email addresses, or socials. If you see a prompt to verify them when logging in, or from your Trailblazer account settings page, there are some possible reasons:

- You logged in with a social or Salesforce account that has an unverified email address.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-trailblazer_identity-264-0-0-production-enus/2aa434f6-b0cb-4897-96e6-78c76422908c/images/icon_note.png)
    
    Note Verify an email address by retrieving the single-use code from your email account when prompted and entering it on the Enter Your Single-Use Code screen
- When you logged in, we found other accounts that we think you own and are asking you to verify them.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-trailblazer_identity-264-0-0-production-enus/2aa434f6-b0cb-4897-96e6-78c76422908c/images/icon_note.png)
    
    Note Verify a social account by clicking **Log In to Verify** and following the on-screen instructions.

If you decide to disconnect an identity instead of verifying it, your account activity remains unchanged. You must have at least one verified email associated with your account.

#### See Also

- [_Salesforce Help—Trailblazer Recovery Accounts_](https://help.salesforce.com/articleView?id=tbid_recovery_account.htm&language=en_US)
- [_Salesforce Help—Trailblazer Account Merges_](https://help.salesforce.com/articleView?id=tbid_account_merges.htm&language=en_US)