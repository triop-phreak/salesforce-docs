---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 502291ef992cbfc2f0537f463cd97d66be1370de9fd05fc578ab57c3f6f18852
title: FAQs for Delegated Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_delauthentication_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_delauthentication_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b593029aa91f808d93e8d84101f2b85d0369ea76cf8541c95c1f21a8918b1dd1
description: Review these frequently asked questions (FAQs) to help you implement and troubleshoot delegated authentication.
products:
  - Security
release: "264"
---
# FAQs for Delegated Authentication

Review these frequently asked questions (FAQs) to help you implement and troubleshoot delegated authentication.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

Are there any requirements for implementing my web service?

Your org’s implementation of the web service must be accessible by Salesforce servers, so deploy the web service on a server in your DMZ. Remember to use your server’s external DNS name when entering the delegated gateway URL in Single Sign-On Settings.

For security reasons, make your web service available by TLS. A certificate from a trusted provider, such as Verisign or Thawte, is required. For a list of trusted providers, contact Salesforce.

Are there special mapping considerations?

Map your org’s internal usernames to your Salesforce usernames. If your org doesn’t follow a standard mapping, extend your user database schema to include the Salesforce username as an attribute of a user account. Your authentication service can then use this attribute to map back to a user account.

Namespaces, element names, and capitalization must be exact in SOAP requests. Wherever possible, generate your server stub from the WSDL file to ensure accuracy.

How are passwords reset when delegated authentication has been implemented?

Password reset is disabled for delegated authentication because Salesforce no longer manages user passwords. Users who try to reset their passwords in Salesforce are directed to their Salesforce admin.

Where can I view delegated authentication errors?

Admins with the Modify All Data permission can view the 21 most recent login errors for your Salesforce org. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Delegated Authentication Error History**. For each failed login, you can view the user's username, login time, and the error.