---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b3327ec8f18f6d260023f60cc8b572e89b0babeb7ba66a524110f995463e1bb
title: Custom URL Paths in LWR Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/template/template-differences-url.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/template-differences-url.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb5612a3b66817336891918e2e1bc538a4eb9e4393140e862e2cdf82f74f4d36
products:
  - Experiences
---

# Custom URL Paths in LWR Sites

Unlike Aura sites, LWR sites in Experience Cloud support custom URL paths, meaning no more `/s` cluttering up your site’s URL—for example, `https://mycustomdomain.com/mypage`.

Before Winter ’23, you could create an authenticated or an unauthenticated LWR site. Unauthenticated sites supported custom URL paths, but authenticated sites included `/s` at the end of the base URL—for example, `https://mycustomdomain.com/s/mypage`.

LWR sites created in Winter ’23 or later no longer include `/s` in their URLs and are authenticated sites by default. Authenticated sites allow users to log in and access user-specific data, but you can also include public pages or make the entire site publicly accessible.

Sites that don’t use `/s` can still access Visualforce pages by instead appending `vforcesite` to the base URL—for example, `https://mycustomdomain.com/vforcesite/mypage`. You can also find the `vforcesite` URL in **Setup** | **Custom URLs**.

**note:** Unauthenticated LWR sites created before Winter ’23 are open to anyone on the web and don’t support login or authentication. Therefore, the Members, Contributors, Login & Registration, and Emails areas in the Administration workspace are unavailable because their settings don’t apply to unauthenticated sites.

**See Also**  


-   [*Experience Cloud Developer Guide*: Considerations for Deploying Authenticated LWR Sites](https://developer.salesforce.com/docs/atlas.en-us.communities_dev.meta/communities_dev/communities_dev_migrate_considerations_lwr.htm)
-   [*Salesforce Help*: Control Public Access to Your Experience Builder Sites](https://help.salesforce.com/s/articleView?id=platform.community_builder_page_access_settings.htm&type=5)
-   [*Salesforce Help*: Update Your LWR Site URL to Remove /s](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_enhanced_url.htm)

