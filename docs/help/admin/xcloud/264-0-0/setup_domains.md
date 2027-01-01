---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80de2128e8a69627b41a061e87219cf66ddf965a76ec68340b72cc1c02d89122
title: Allow the Required Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_domains.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_domains.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dc161830b842b76b7a48cd3543e794a8b67b12fab54fedfc52fe09cfe517a2b
description: To enable your users to access Salesforce, you must add the standard Salesforce domains to your list of allowed domains.
products:
  - Security
release: "264"
---
# Allow the Required Domains

To enable your users to access Salesforce, you must add the standard Salesforce domains to your list of allowed domains.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions.</td></tr></tbody></table>

If you control your users’ or servers’ access to the internet through allowlists, add these domains to make sure that you receive all Salesforce content. If your users have general access to the internet, no action is required.

If you filter inbound email by domain, see [Update Email Filters for System-Generated Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_notification_domains.htm&release=264.0.0&type=5 "To help protect your users from domain spoofing and phishing attempts that impersonate legitimate Salesforce notifications, Salesforce sends system-generated email from a dedicated email domain. System-generated email includes password resets, welcome emails, and other notifications from the Salesforce Platform. If you filter inbound email, update your filters to make sure that your users receive these important messages.").

## Salesforce Domains to Allow

To enable all Salesforce functionality, add these Salesforce-managed domains.

 
| Domain | Use |
| --- | --- |
| \*.force.com | Visualforce pages, Lightning pages, and content (files) stored in Salesforce. |
| \*.forceusercontent.com | Maps and location services. |
| \*.force-user-content.com | User content stored in Salesforce. |
| \*.salesforce.com | Salesforce login authentication. Also used for multiple Salesforce content sites, including Salesforce Help, Salesforce Developers, Salesforce Admins, Trailblazer Communities, and Trailhead. |
| \*.my.salesforce.app | Securely hosts React and other multi-framework web apps with browser-native isolation from Lightning Experience and internal Salesforce components. Not available on Alibaba Cloud or Salesforce Government Cloud. |
| \*.salesforceliveagent.com | Chat, Omni-Channel, and SOS. |
| \*.salesforce-experience.com | Experience Builder for Experience Cloud sites. |
| \*.salesforce-hub.com | Customer 360 Data Manager. |
| \*.salesforce-scrt.com | Next generation Omni-Channel engagement. (Examples: Voice and messaging.) |
| \*.salesforce-setup.com | Setup pages in Salesforce. |
| \*.salesforce-sites.com | Salesforce Sites. |
| \*.sfdcopens.com | Email tracking. (Reserved for future use.) |
| \*.site.com | Experience Cloud sites. |
| \*.svc.sfdcfc.net | Email integration for Salesforce Inbox users. |
| .trailblazer.me | Sign-up, login, and profile and settings management with multiple Salesforce-related sites, including AppExchange, IdeaExchange, Salesforce Help, Trailhead, and Trailblazer Communities. |
| \*.trailhead.com | Enablement Sites (myTrailhead). |

These Salesforce-managed domains were used in orgs without enhanced domains, a feature that was enforced in Winter ’24. After you remove all references to these domains, you can remove these domains from your allowlists.

 
| Domain | Use |
| --- | --- |
| \*.documentforce.com | Content (files) stored in Salesforce orgs without enhanced domains. |
| \*.lightning.com | Lightning container components in orgs without enhanced domains. |
| \*.salesforce-communities.com | Experience Builder for Experience Cloud sites in orgs without enhanced domains. |
| \*.sfdc.sh | Chat, Omni-Channel, and SOS in orgs without enhanced domains. |
| \*.visualforce.com | Visualforce pages in orgs without enhanced domains. |

## Domains to Allow for the Salesforce Mobile App

To make sure that you receive all content in the Salesforce mobile app, add these domains.

- analytics.localytics.com
- manifest.localytics.com
- \*.bugsnag.com
- \*.bugsnag.smartbear.com

## Domains to Allow for Login Screen Content

Use these domains to deliver content in the right frame of your login screen. If you don’t allow these domains, the right side of a non-customized login page can show page-load errors.

- \*.sfdcstatic.com
- secure.eloqua.com
- \*.google.com
- \*.doubleclick.net
- www.facebook.com
- \*.google-analytics.com

The right frame content is displayed in the following URLs.

- login.salesforce.com
- test.salesforce.com
- <yourInstance>.salesforce.com
- A My Domain URL without a customized login page (for example, norns.my.salesforce.com)

## Domains to Allow for Trailblazer Identity Login Screen Content

Use these domains to deliver content in the Trailblazer Identity login screen. If you don't allow these domains, you see a blank screen when trying to log in via Trailblazer Identity.

- \*.oktacdn.com
- \*.okta.com
- \*.lightningdesignsystem.com
- \*.sfdcstatic.com
- cdn.cookielaw.org
- \*.onetrust.com
- \*.googletagmanager.com
- \*.google-analytics.com
- trailblazer-identity.my.site.com

## Domains to Allow for Fin Implementation

If you’re implementing Fin, make sure to review and allow the domains listed in the Fin (formerly Intercom) Help content. See [Using Intercom with Content Security Policy](https://www.intercom.com/help/en/articles/3894-using-intercom-with-content-security-policy). If you don’t allow these domains, the Fin experience may not load properly.

#### See Also

- [IP and Domain Access](https://help.salesforce.com/s/articleView?id=xcloud.security_access_ip_domains.htm&release=264.0.0&type=5 "Add the required domains to your network allowlist, and configure IP allowlists in Salesforce.")