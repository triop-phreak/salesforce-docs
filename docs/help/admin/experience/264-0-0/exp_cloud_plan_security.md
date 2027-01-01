---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30e0d6d2337806ba92ef789b1b42b034827d79144a17efa88621940444a0bfd7
title: Develop a Security Plan for Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/exp_cloud_plan_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.exp_cloud_plan_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d95268aaa0f1a79339f925c1c3bdd4861df17ed4b5981db2042b7b7cae36ab8
description: Salesforce has various security settings and permissions you can use when you’re building a site on the Experience Cloud platform. Before you start creating a site, put together a security plan that can help you during the implementation.
products:
  - Experiences
release: "264"
---
# Develop a Security Plan for Your Experience Cloud Site

Salesforce has various security settings and permissions you can use when you’re building a site on the Experience Cloud platform. Before you start creating a site, put together a security plan that can help you during the implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Why Is This Important?

The security of the data you store in Salesforce is critical to the integrity of your business. Beyond data, security includes authentication, public unauthenticated access, and cookie management.

## What Should You Keep in Mind?

Making a detailed and specific plan for your data security needs is an essential step to creating a safe and secure site for your customers and partners. Ask these questions before you start your implementation.

Data Security and Encryption:

- How much access to different objects in Salesforce do you want to give to your site’s users?
- Is this access different for authenticated users versus unauthenticated users?
- What external organization-wide sharing settings do you need so you can restrict the default access level for an object’s records?
- What field-level security settings do you need so that you can restrict users from seeing certain fields?
- What object permissions must you specify for users to create, read, edit, and delete records for each object?
- Do you want to encrypt data elements, such as standard or custom fields or files?
- Does your Salesforce org already have an encryption policy for its internal users?

Access:

- Do you want your users to sign in to the site, only browse as guest users, or both?
- Which default object permissions, if any, do you want to apply to the guest user profile?
- Which system permissions do you want to remove from the guest user profile?
- Which Visualforce pages and Apex controllers do your guest users need access to?
- Do you want guest users to see other members of your site?
- Do you want to use nicknames to protect the identity of your site’s members?

Authentication:

- Do you want your users to self-register?
- Do you want site users to authenticate using an external identity provider (single sign-on)?
- Do you need configurations for third-party authentication providers, such as Facebook or LinkedIn?
- Do you want to build integrations between your site and custom branded apps, such as mobile or desktop apps?

Cookies:

- Do you need end-user cookie consent management?

## Find Out More

- ![Video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/icon_video.png) [Who Sees What in Experience Cloud](https://salesforce.vidyard.com/watch/bLE3QNRSej2iasw9vvc6Tk)
- ![Video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/icon_video.png) [Show Me How: External Sharing](https://www.learnexperiencecloud.com/s/news/show-me-how-june-11-2020-MC65E4EQKHYRA7VEZ3BDKAITDOAU)
- ![Trailhead](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/icon_trailhead.png) [Trailhead: Protect Your Salesforce Data](https://trailhead.salesforce.com/en/content/learn/trails/security)
- ![Trailhead](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/icon_trailhead.png) [Trailhead: Share CRM Data with Your Partners](https://trailhead.salesforce.com/en/content/learn/trails/security)
- ![Video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/icon_video.png) [Show Me How: Single Sign-on](https://www.learnexperiencecloud.com/s/news/show-me-how-may-28-2020-MCMLFAUZAMDRG2DP6XZ22BYZW3CQ)
- ![Video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/icon_video.png) [Show Me How: Self Registration](https://www.learnexperiencecloud.com/s/news/show-me-how-may-14-2020-MCU5Y634RFSBHR3HNCCEAC4T3JTI)
- ![Video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/icon_video.png) [Show Me How: Cookie Consent Management](https://www.learnexperiencecloud.com/s/news/show-me-how-cookie-consent-management-MCZL54ZNBMBVARFOO2AE4N6IG3FE)
- ![Help](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/icon_help.png) [Develop Secure Sites: Authenticated and Guest Users](https://developer.salesforce.com/docs/atlas.en-us.communities_dev.meta/communities_dev/communities_dev_security_authenticated_and_guest_users.htm)