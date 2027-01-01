---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 272962456933f082a7ae82f068113da9060f692cd91f12d10fb8f77b029e0616
title: Usernames and Passwords
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/basics_intro_usernames_passwords.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.basics_intro_usernames_passwords.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d151a2700ba05cccda20d85adc720de847eed6f497461cf2874a43e2a53bd0e5
description: In Salesforce, each user is identified with a username, password, and profile. Together with other settings, the profile determines which tasks a user can perform, what data the user can see, and what the user can do with the data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Usernames and Passwords

In Salesforce, each user is identified with a username, password, and profile. Together with other settings, the profile determines which tasks a user can perform, what data the user can see, and what the user can do with the data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (<a href="https://help.salesforce.com/articleView?id=overview_edition_lex_only.htm&amp;type=5&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

Unless otherwise specified, users must not share their passwords with other users. Reassign user credentials to new users only after the previous user is permanently deactivated and no longer has access to the org’s services and content. If you reuse user credentials as permitted and described here, reassign only the username. Don’t reassign the password.

Usernames must be unique across all production orgs or all sandboxes, depending on the instance type. Because Salesforce validates uniqueness for production and sandbox instance types separately, the same username can exist in both instance types. However, to ensure that users don’t confuse production and sandbox orgs, we recommend that they create a separate username for each.

The username must be in the format of an email address, for example, jane@salesforce.com. The email used in your username need not function or match the email address used for the account. You can have the same email address associated with your account across multiple orgs. For example, create unique usernames like jane@company.sandbox and jane@trialorg.company.com, for different accounts that are associated with the same email address. Keep in mind that Salesforce Customer Support can’t change usernames or deactivate users from an org. If you get a Duplicate Username error, check if the username is already in use in your production, trial, or Sandbox orgs. Deactivate or change the username for the user record, then create your account with your desired username in your production org. If you’re unable to change or deactivate a username, contact your Salesforce admin for help. If you’re unable to locate the org where the username is already in use, try a different username to create your account.

#### See Also

- [_Knowledge Article_: Error 'Duplicate Username' when you create a username](https://help.salesforce.com/s/articleView?id=000385306&type=1&mode=1&language=en_US)