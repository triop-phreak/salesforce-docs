---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4895c52b3d35bcbe7006788c745a6243eb917a318f4609dda2b291bd40a502db
title: Considerations for Using Organization-Wide Email Addresses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_orgwide_addresses_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_orgwide_addresses_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e75512329e361459a167df5d039cd4e7ba8fc7ecfe196fc666cc4bb2ba9797a8
description: Review these considerations before you create organization-wide addresses and assign them to Salesforce user profiles.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Using Organization-Wide Email Addresses

Review these considerations before you create organization-wide addresses and assign them to Salesforce user profiles.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

## Email Verification and Domain Ownership Verification

We recommend that all organization-wide email addresses use one of your verified email-sending domains. Salesforce can send email from an organization-wide address only when the email domain is verified or a deliverability setting is enabled. If the setting is enabled, Salesforce uses a substitute email address when an outgoing email includes an unverified email domain in the From header. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&type=5&language=en_US) and [Send Email for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&type=5&language=en_US).

In addition to domain-level verification, each organization-wide address requires verification. An admin verifies a new organization-wide address by clicking the link in the email sent after creating the address. Only verified organization-wide addresses are available to send email from Salesforce.

## Naming and Uniqueness

Consider naming each organization-wide email address based on its specific purpose. Purpose-specific naming makes it easier to assign appropriate permissions and to understand how each address interacts with other features.

For example, you enable the **Use a substitute email addess for unverified domains** Deliverability option in Setup, and you want to specify the organization-wide address for Salesforce to use in the From header of those emails. To reduce the risk of impersonation fraud, you create an organization-wide address that indicates that the user isn’t verified. Your domain is example.com, so you create and verify the organization-wide address, unverified.email@example.com.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_tip.png)

Tip If you decide to use a subdomain, such as email@unverified.example.com, for an organization-wide address, remember to verify the subdomain separately via a DKIM key or authorized email domain. Salesforce can send email from an organization-wide address only when the email-sending domain is verified.

Also review your organization-wide addresses and the email addresses for service features. If an organization-wide address with Allow All Profiles to Use this From Address enabled is used for another purpose, the organization-wide address settings can override feature-specific restrictions. For example, when the [Email-to-Case](https://help.salesforce.com/s/articleView?id=service.setting_up_email-to-case.htm&type=5&language=en_US) routing address is also an organization-wide address with **Allow All Profiles to Use this From Address** enabled, all users can select the address as a From Address, regardless of the restrictions set for the Email-to-Case feature.

## Limitations

You can’t use organization-wide email addresses in these contexts.

- Scheduled reports
- Scheduled 1:1 emails
- Scheduling dashboards for refresh
- Sending mail merge emails, mass emails, and meeting requests to contacts and leads

You can't delete or change an organization-wide address when an email alert uses the address.

If the sender's email address is an organization-wide address that isn't set for User Selection and Default No-Reply Address, the quick actions on Email.Message records are limited. The Reply, Reply All, and Forward standard quick actions don't appear on Email.Message records. Manage this setting in Organization-Wide Addresses in Setup.

## Only One No-Reply Address

To configure a default No-Reply address, create a No-Reply organization-wide address or select No-Reply as the purpose on an existing organization-wide address. You activate the new No-Reply email address when you verify the new organization-wide address.

You can’t delete the active No-Reply organization-wide address, and only one verified No-Reply organization-wide address can be active at a time. To change the No-Reply address, follow the same process. Each time a new No-Reply organization-wide address is verified, it replaces the previously verified one.

## Email Client Integration

You can use organization-wide addresses with Outlook© and Gmail™ integration. If a user's connected account or sender email address matches the organization-wide address, the organization-wide address takes precedence in the `From:` dropdown. The connected account or sender email addresses aren't available.

The verified organization-wide address is used as the `From` address in emails sent from the unauthenticated guest user record, such as emails sent from some custom flows. Outgoing emails are blocked when they're sent from an unverified address in the guest user record. Outgoing emails are also blocked when the organization-wide email address uses an unverified email domain.

#### See Also

- [Organization-Wide Email Addresses](https://help.salesforce.com/s/articleView?id=sales.orgwide_email.htm&release=264.0.0&type=5 "To enable users to send emails on behalf of a team or department, instead of using their individual email addresses, set up an organization-wide email address. Specify which user profiles or permission sets can use each address, and select one organization-wide address as your no-reply email address. With the required permissions, both users and system-generated emails can use an organization-wide address to send email from Salesforce.")
- [Set Up Organization-Wide Email Addresses](https://help.salesforce.com/s/articleView?id=sales.emailadmin_manage_orgwide_email_addresses.htm&release=264.0.0&type=5 "You can define and manage organization-wide email addresses for each permission set or user profile. When sending email from Salesforce, users with these permission sets or profiles can select their own address or the organization-wide address for the email From address. Replies are delivered to the selected address.")