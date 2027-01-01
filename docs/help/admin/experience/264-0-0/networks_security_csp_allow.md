---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92cb4329a35a7dd54f6b0de484e11f7afac575c3b329adf3a2ad96945cd55122
title: Where to Allowlist Third-Party Hosts for Experience Builder Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_security_csp_allow.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_security_csp_allow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c21b48e734e947272045ce0e348db024d8750ae4fadf960a8a6d4e7518fe205
description: Regardless of your security level, you must allowlist all non-script resources such as images, style sheets, and fonts that are hosted outside your Experience Builder site. And if you reference external JavaScript files in your site, you must allowlist these remote hosts.
products:
  - Experiences
release: "264"
---
# Where to Allowlist Third-Party Hosts for Experience Builder Sites

Regardless of your security level, you must allowlist all non-script resources such as images, style sheets, and fonts that are hosted outside your Experience Builder site. And if you reference external JavaScript files in your site, you must allowlist these remote hosts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

You allowlist hosts differently depending on the resource type. Non-script resources from external hosts, such as a logo or style sheet stored on a corporate site, can be shared with Lightning Experience across your org and are allowlisted in Setup. Script resources from external hosts such as JavaScript are instead specific to each site and are allowlisted in Experience Builder. Allow only external sites that you trust.

These sites are allowed automatically.

- All Salesforce-hosted data and files when referenced in your site.
- Google Analytics required sites when you add your tracking ID to the Google Analytics setting in Experience Builder. These addresses include https://www.google-analytics.com, https://stats.g.doubleclick.net, and https://www.googletagmanager.com/gtag/js. Some configurations of the Google Analytics integration require more domains to be allowlisted manually. See the [Google Analytics directives](https://developers.google.com/tag-platform/tag-manager/web/csp#google_analytics_4_google_analytics) from Google.
- In sites where Chatter is enabled, addresses that can be referenced by image tags in Chatter feed comments with video and the Rich Content Editor’s video insertion functionality. These addresses include https://img.youtube.com, https://i.ytimg.com, and https://i.vimeocdn.com, and addresses that can be referenced by frame tags, such as https://img.youtube.com, https://player.vimeo.com, and https://play.vidyard.com.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)

Tip Allowlist scripts or images used by external hosts that you already allowed so that those resources are displayed.

## Where to Allow Hosts of Non-Script Resources

Non-script resources hosted outside your site use a `src` attribute defined by https://any.otherdomain.com or wss://any.otherdomain.com. Common non-script resources include:

- Images
- Style sheets
- Fonts
- Media (audio and video)
- URLs using script interfaces
- Resources contained in frame elements
- Third-party APIs
- WebSocket connection

For these non-script resources, you allow hosts via Content Security Policy (CSP) directives in Trusted URLs in Setup. The resources are then available for all your Experience Builder sites. See [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&type=5&language=en_US).

## Where to Allow Hosts of Script Resources

For remote script resources such as JavaScript, you allowlist hosts in Experience Builder from Settings and then Security & Privacy.

After you select a security level, you can add hosts in the Trusted Sites for Scripts area that appears. To use remote resources in your other Experience Builder sites, you must allowlist each resource separately per site.

![Security tab of Experience Builder settings showing trusted sites in list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/experience_builder_csp_trusted_sites.png)

From the Trusted Sites for Scripts section, you can edit or delete a site in the allowlist. You can also activate or deactivate trusted sites, which makes it easy to test or maintain your site without deleting sites from the site configuration. And if you change to a different CSP security level, these allowed sites remain, which permits you to switch security levels easily.

#### See Also

- [Track Site Users with Your Google Analytics Tracking ID](https://help.salesforce.com/s/articleView?id=experience.community_builder_google_id.htm&release=264.0.0&type=5 "Add your Google Analytics™ tracking ID to track page views. Enable access to your Salesforce data for deeper insights. Then, adjust your pages to more accurately reach your customers.")