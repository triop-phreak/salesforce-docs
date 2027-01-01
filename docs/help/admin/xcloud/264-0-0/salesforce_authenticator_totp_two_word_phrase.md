---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faba7f4c8e4ae25ef03b4091c65939fad397d0115c06c14a87cee81ab79fa321
title: Two-Word Phrases vs. 6-Digit Time-Based One-Time Passcodes (TOTPs)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_authenticator_totp_two_word_phrase.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_totp_two_word_phrase.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33ce660ff41f8b9a2491d328a51f5500a69419525c5bf70398b78eb5927ef7db
description: Are you wondering about the difference between two-word phrases and six-digit time-based one-time password (TOTP) codes used in the Salesforce Authenticator mobile app? You're in the right place.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Two-Word Phrases vs. 6-Digit Time-Based One-Time Passcodes (TOTPs)

Are you wondering about the difference between two-word phrases and six-digit time-based one-time password (TOTP) codes used in the Salesforce Authenticator mobile app? You're in the right place.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Authenticator setup available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Multi-factor authentication with Salesforce Authenticator available in: all editions</td></tr></tbody></table>

## Salesforce Ecosystem Accounts and Other Accounts

The way you use two-word phrases and TOTPs depends on the type of account you use with Salesforce Authenticator. Here's how we break down the two types of accounts.

We use the term Salesforce Ecosystem Accounts to refer to Salesforce-related accounts that support the full set of Salesforce Authenticator features, including push notifications and automations. These accounts make up the Salesforce ecosystem:

- Salesforce.com
- Commerce Cloud
- Heroku
- Sales Cloud
- Marketing Cloud
- MuleSoft
- Quip
- Tableau

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note This list doesn't include all Salesforce-related accounts because they don't all support all Salesforce Authenticator features. For example, this list doesn't include Slack even though it's a Salesforce company.

When we refer to other accounts, we mean any account that isn't part of the Salesforce ecosystem. For example, other accounts can include Slack, Google, and Facebook accounts.

## Two-Word Phrases

Two-word phrases are only for connecting Salesforce ecosystem accounts to Salesforce Authenticator. You can't use them to connect other accounts.

When you connect a Salesforce ecosystem account, you start from the service that you're trying to connect to. The specific flow depends on the account and your company, but in all cases, the service prompts you to enter a two-word phrase from Salesforce Authenticator. To get the two-word phrase, open Salesforce Authenticator and tap **Add an Account**. Salesforce Authenticator pops up a screen with a two-word phrase. Enter the two-word phrase as prompted.

Below the two-word phrase that displays in Salesforce Authenticator, you also see an option to scan a QR code. For Salesforce ecosystem accounts, ignore this option. You can use QR codes only to connect to other account types.

## Six-Digit TOTP Codes

Six-digit TOTP codes are used for verifying your identity when you log in. Each TOTP remains valid for 30 seconds. The TOTP's countdown timer is displayed in the app.

How you use TOTPs depends on your account type.

- For Salesforce ecosystem accounts, six-digit TOTP codes are one option for verifying your identity. For a smoother login experience, [enable push notifications](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_push_notifications.htm&language=en_US) or [set up automation](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_automate_trusted_requests.htm&language=en_US) instead. If push notifications or automations aren't working, though, [six-digit TOTPs can come in handy](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_notifications_unavailable.htm&language=en_US).
- For other accounts, six-digit TOTP accounts are the only option for verifying your identity.
    
    For example, here's how you can use Salesforce Authenticator to verify your identity when you log in to a Google account. Google prompts you to enter a code from Salesforce Authenticator. You open Salesforce Authenticator and find your Google account, then enter the six-digit TOTP in Google.
    
    For more information, see [Use Salesforce Authenticator with Your Other Accounts](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_totp.htm&language=en_US).