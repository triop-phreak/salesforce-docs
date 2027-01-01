---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c85c6a9896acdb5d2965c8eb312f3d7a4e96a705dd0c99ec5f7a940fbb636c31
title: General Enhancements for Salesforce Suites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/starter_prosuite_rn_2026_spring_release_general.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_rn_2026_spring_release_general.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 350ecd6c417c1af69aeb89f35421bf6da03ff72b9be596202bf33296e84f113c
description: Starting with Spring ’26, all existing Starter and Pro Suite orgs that are connected to Microsoft Office 365 must transition to Microsoft Graph. All emails sent from Salesforce in paid Suites must originate from a verified domain. Explore dark mode theme for Starter orgs who are using Salesforce Lightning Design System 2 (SLDS 2).
products:
  - Cross Cloud
release: "264"
---
# General Enhancements for Salesforce Suites

Starting with Spring ’26, all existing Starter and Pro Suite orgs that are connected to Microsoft Office 365 must transition to Microsoft Graph. All emails sent from Salesforce in paid Suites must originate from a verified domain. Explore dark mode theme for Starter orgs who are using Salesforce Lightning Design System 2 (SLDS 2).

## Modernize Your Microsoft Office 365 Connection with Microsoft Graph API

Maintain a secure and reliable connection for Einstein Activity Capture by moving from legacy Microsoft Exchange Web Services (EWS) to the modern Microsoft Graph API for Microsoft Office 365. Upgrade your connection to make sure that your email and calendar syncing remains uninterrupted before Microsoft retires EWS in October 2026. If you’re setting up Einstein Activity Capture with Microsoft Office 365 starting in Spring ’26, you’re automatically authenticated by using Microsoft Graph. If you set up Einstein Activity Capture to use Microsoft Office 365 before Spring ’26, upgrade to Microsoft Graph by August 2026 to avoid service disruption.

**See Also:**[Start Microsoft Graph Upgrade for User-Level Connections](https://help.salesforce.com/s/articleView?id=sales.eac_start_migration_user_level.htm&type=5&language=en_US)

## Verify Your Email Domain Ownership to Send Emails in Starter or Pro Suite

As part of our commitment to email security and deliverability, Salesforce is moving to a mandatory domain verification model. Mandatory domain verification makes it so only authorized owners can send mail from your specific domain, protecting your brand's reputation.

Starting with Spring ’26, all emails sent from Salesforce in paid Suites must originate from a verified domain. Without a verified domain—either your own or Salesforce’s–from which to send emails, emails will fail to send. To verify your own domain, set up a [DKIM key](https://help.salesforce.com/s/articleView?id=sales.emailadmin_create_secure_dkim.htm&type=5&language=en_US) or [set up an authorized email domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_setup.htm&type=5&language=en_US) directly in Salesforce. To send emails from the default Salesforce domain, go to the Deliverability page in setup and select **Substitute unverified email sending domains**.

**Note for New Customers:** This requirement is active immediately for all new orgs. Existing orgs have until April 27, 2026 to complete verification for domains used within the last 30 days.

**See also:** [Verify Your Email Domain Ownership](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_verify_email_domain.htm&release=260&type=5&language=en_US).

## Customize Your Themes with Dark Mode (Beta) for Starter Suite

You can now turn on dark mode for SLDS 2 themes in Salesforce Starter Suite orgs. An inversion of the traditional light color scheme, dark mode displays light-colored text and visual elements on a dark background. With dark mode enabled, your users can select if your org’s appearance is dark or light, or follows their computer settings. Enjoy a preview mode to test dark mode before activation and for custom themes.

To enable dark mode, from Advanced Setup, in the Quick Find box, enter Themes and Branding and select it. Click **New Theme,** or click Dropdown icon next to an existing SLDS 2 theme and then select **Edit**. In the Dark Mode section, select **Let users enable dark mode.**