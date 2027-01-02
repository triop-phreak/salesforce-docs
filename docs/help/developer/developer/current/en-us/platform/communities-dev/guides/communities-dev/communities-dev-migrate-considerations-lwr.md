---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7c6d8f6ef01caf8679edf86793d99178020696bd9592f795d138048fe917981
title: Considerations for Deploying Authenticated LWR Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-migrate-considerations-lwr.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-migrate-considerations-lwr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2eabe0b5adce4a24b8b6e82775bd0147f47e6bf3f168faac297d432fa1f469c
products:
  - Experiences
---

# Considerations for Deploying Authenticated LWR Sites

Beginning in Winter ’23, new LWR sites created through Experience Builder or Connect API don’t include /s at the end of their URLs. URLs for authenticated LWR sites created before Winter ’23 still include /s, and this URL structure update impacts deployment if sandbox and production URLs don’t match. Learn which deployment scenarios are supported and how to resolve unsupported deployment errors related to /s.

|Required Editions|
|-----------------|
|Available in: Salesforce Classic ([not available in all orgs](https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&type=5)) and Lightning Experience|
|Available in: **Enterprise**, **Developer**, **Performance**, and **Unlimited** Editions|

**note:** The described scenarios assume that sandbox and production are on the same version of Salesforce. Deploying a site from a newer version to an older version isn’t supported.

## Metadata API Deployments

-   Creating a site through Metadata API deployment is supported, whether the source site’s URL includes /s. If the source site’s URL includes /s, the new target site’s URL includes /s. If the source site’s URL doesn’t include /s, the new target site’s URL doesn’t include /s.
-   To update a site with Metadata API deployment, the source site’s URL and the target site’s URL must match. Both URLs must include /s, or neither URL can include /s.
-   To resolve a Metadata API deployment error related to /s, update your metadata bundle to add or remove /s from the source site’s URL. Ensure that the source site’s URL matches the target site’s URL. You can’t add /s to or remove /s from the target site’s URL.

## Change Set Deployments

-   Creating a site through change set deployment is supported, whether the source site’s URL includes /s. If the source site’s URL includes /s, the new target site’s URL includes /s. If the source site’s URL doesn’t include /s, the new target site’s URL doesn’t include /s.
-   To update a site with change set deployment, the source site’s URL and the target site’s URL must match. Both URLs must include /s, or neither URL can include /s.
-   To resolve a change set deployment error related to /s, rename either the source site or the target site through the API or Experience Builder. Renaming one of the sites creates a site instead of updating the target site. You can’t add /s to or remove /s from either the source site’s URL or the target site’s URL.

