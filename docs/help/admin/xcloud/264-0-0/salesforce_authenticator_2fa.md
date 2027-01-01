---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9d3a99e2acc9ed880642e894d596179124024da786b97581d7fd110c21612d6
title: Use Salesforce Authenticator for Multi-Factor Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_authenticator_2fa.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_2fa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31708adf155ce6bc3f6e166f3666947bc3e2e315c4ac9a19f491f803aaacce9e
description: We all want to keep our online accounts and data secure. Salesforce wants that too, which is why multi-factor authentication (MFA) is required for all logins to the user interface. MFA adds an extra layer of security by requiring you to enter two or more pieces of evidence (or factors) about your identity when you log in. The first factor is something you know, like your username and password combination. The second is a verification method that you have in your possession, like the Salesforce Authenticator mobile app. With MFA, even if hackers steal your password, they can’t log in because they don't have your mobile device with Salesforce Authenticator installed on it.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Use Salesforce Authenticator for Multi-Factor Authentication

We all want to keep our online accounts and data secure. Salesforce wants that too, which is why multi-factor authentication (MFA) is required for all logins to the user interface. MFA adds an extra layer of security by requiring you to enter two or more pieces of evidence (or factors) about your identity when you log in. The first factor is something you know, like your username and password combination. The second is a verification method that you have in your possession, like the Salesforce Authenticator mobile app. With MFA, even if hackers steal your password, they can’t log in because they don't have your mobile device with Salesforce Authenticator installed on it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

Many mobile authenticator apps generate verification codes that expire after a certain amount of time. When you log in to an online account that requires MFA, you enter the code along with your username and password. Salesforce Authenticator makes MFA even easier with more options for verification. You can verify your identity by entering a code or by simply responding to a notification. You can even set up a trusted location and verify your identity just by being there.

When someone tries to log in or access restricted online data in your Salesforce account, Salesforce sends a notification to your mobile device. You open the Salesforce Authenticator app to see details of the online activity. After you check the details, you can tap **Approve** to verify that the activity belongs to you. If you don’t recognize the activity, you tap **Deny** to block it. You can also flag the blocked activity for your Salesforce admin.

Before you can use Salesforce Authenticator for MFA logins, you must register the app to connect it to your Salesforce account. You can do this step anytime from your personal settings.

## Salesforce Authenticator Isn't Only for Your Salesforce Account

You can also use the app to log in to your other online accounts. For example, use Salesforce Authenticator to add an extra layer of security when you log in to Facebook. When you connect Salesforce Authenticator to accounts other than Salesforce, you verify your identity with verification codes instead of notifications or location-based verification. You can use Salesforce Authenticator with any service that supports MFA with time-based one-time passwords (TOTPs).

#### See Also

- [What Is Multi-Factor Authentication?](https://help.salesforce.com/s/articleView?id=xcloud.basics_identity_mfa.htm&release=264.0.0&type=5 "Faced with rising threats like phishing attacks, credential stuffing, and account takeovers, we all want to keep our online accounts and data secure. Multi-factor authentication (MFA) is one of the easiest and most effective ways to do that because it requires multiple pieces of identity evidence each time you log in. MFA is so important, Salesforce requires it for all logins to the user interface.")