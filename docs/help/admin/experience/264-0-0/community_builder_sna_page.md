---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ab39092f2c4e22ab3f81b9ea017390c5db399a91ff3e79ff9e28466161dbb6b
title: Use a Custom Service Not Available Page for Your Experience Builder Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_sna_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_sna_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0fd3cf530bf64e8b1a594e8c58ee6c378ea3467b1ca8c3ed51543b73923faaa
description: Maintain business continuity with customers and enable them to log cases when your site is down using the Service Not Available page in Experience Builder.
products:
  - Experiences
release: "264"
---
# Use a Custom Service Not Available Page for Your Experience Builder Site

Maintain business continuity with customers and enable them to log cases when your site is down using the Service Not Available page in Experience Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=exp_cloud_basics_glossary.htm&amp;language=en_US" target="_blank">LWR and Aura sites</a></td></tr></tbody></table>

This feature is available for most sites that use Salesforce’s CDN for Digital Experiences. The Salesforce CDN is enabled by default for sites that use enhanced domains. You can also configure custom domains to use the Salesforce CDN option.

## The Service Not Available Page in Experience Builder

The Service Not Available page is an offline page. It appears when a site isn’t available or if there is an unexpected 500 error on the site page. When the site is up and running, the Service Not Available page has no impact on the user’s experience of the site.

![Experience Builder Service Not Available page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/exp_builder_sna_page.png)

The Service Not Available page also appears to users when the site is down for maintenance. When an admin deactivates a site, they still see the site, but users see the Service Not Available page.

The Service Not Available page is enabled by default, unless you’re using your own static resource. To enable the Service Not Available page instead of using your own static resource:

1. Click the Experiences Menu icon.
2. Select **Administration** | **Pages**.
3. Check the radio button next to **Use the auto-generated Service Not Available page in Experience Builder** and save your changes.
4. To make it available for use, publish the page.

![Service Not Available configuration page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/exp_builder_sna_enable.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Custom pages named Service Not Available prevent Salesforce's standard Service Not Available page from automatically migrating to your org. To replace a custom page named Service Not Available with Salesforce's standard Service Not Available page, rename the conflicting custom page. Contact Salesforce Customer Support if you need further assistance.

## Service Not Available Page in ExperienceBundle

The Service Not Available Page also exists as a service-not-available route type in ExperienceBundle. Developers must update their file in order to avoid getting an error on missing this route type.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Images from secondary static resources aren't supported for system-generated SNA bundles using the HTML editor.

## Maintain Business Continuity with Email-to on the Service Not Available Page

So that users can log cases when the site is down, you can enable Email-to-Case on your Service Not Available page. First set up Email-to-Case, then encourage your users to use the configured email to submit cases using your Experience Builder Service Not Available page. You can also enable users to create additional records from your Service Not Available page, beyond cases, using Email-to-packages found on AppExchange.

## Maintain a Consistent Experience Between Your Experience Builder and Visualforce Sites

You can display the same Service Not Available page on your Experience Builder and Salesforce Tabs + Visualforce sites. After you’ve customized your page in Experience Builder and have published it to your site, it automatically becomes a static resource for your org.

The Service Not Available static resource:

- Must be a public .zip file 5 MB or smaller.
- Must contain a page named maintenance.html at the root level of the .zip file. Other resources in the .zip file, such as images or CSS files, can follow any directory structure.
- Must contain only files that have file extensions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Images from secondary static resources are not supported for system-generated SNA bundles usienr the HTML editor.

To use the page on your Visualforce site:

1. Open **Experience Workspaces** or **Experience Management**.
2. Navigate to **Administration** | **Pages**.
3. Select ![Lookup search icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lookup.png) next to Service Not Available to search for the Service Not Available static resource generated for your Experience Builder site. Upload it as a static resource.
4. Save your changes.

## Service Not Available Page and the Salesforce Edge Network

If your site uses the Salesforce Edge Network, the Service Not Available page appears when Salesforce servers are down regardless of whether you enabled enhanced domains.

However, when you deactivate your site or take it down for maintenance, the page that appears depends on your enhanced domain configuration, rather than on your Salesforce Edge Network status.

- If enhanced domains is enabled, the Service Not Available page appears. This occurs because enabling enhanced domains automatically enables the Salesforce CDN, which takes priority over Salesforce Edge Network settings.
- If enhanced domains is disabled, the Visualforce Maintenance page appears.

#### See Also

- [Set Up Email-to-Case](https://help.salesforce.com/s/articleView?id=service.setting_up_email-to-case.htm&type=5&language=en_US)
- [Use a Custom Service Unavailable Page in Your Salesforce Tabs + Visualforce Site](https://help.salesforce.com/s/articleView?id=experience.networks_custom_sna_page.htm&release=264.0.0&type=5 "On rare occasions, if your Salesforce Tabs + Visualforce site isn’t available because of a service outage, Salesforce displays a generic Service Not Available page with Lightning Platform branding. You can replace this page with a custom company-branded static resource page for a personalized user experience for your Salesforce Tabs + Visualforce site members.")