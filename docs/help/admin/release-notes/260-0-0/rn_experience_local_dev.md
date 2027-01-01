---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51b4653c416960e268e7c0c003d57fbb5084f602b4732f896472f94b8a500fed
title: Quickly Develop Lightning Web Components in a Real-Time Preview of Your LWR Site (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_experience_local_dev.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_experience_local_dev.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd45ef63c918d3c49fd536ebe9fec8bb2a67c517b461e06fc8e0c4a52a5e775c
description: Local Dev detects changes in your source code and updates your Lightning Web Runtime (LWR) site preview so you don’t have to redeploy code or manually refresh your browser. This feature, now generally available, includes some changes since the last release.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Quickly Develop Lightning Web Components in a Real-Time Preview of Your LWR Site (Generally Available)

Local Dev detects changes in your source code and updates your Lightning Web Runtime (LWR) site preview so you don’t have to redeploy code or manually refresh your browser. This feature, now generally available, includes some changes since the last release.

**Where:** This change applies to [LWR sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US) accessed through Lightning Experience and Salesforce Classic (not available in all orgs) in Enterprise, Performance, Unlimited, and Developer editions. You must have at least [one active community license](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US) in your org to use this feature.

**How:** Starting in Spring ’26, the `sf lightning dev site` command doesn't support the `--ssr` flag.

To learn how to set up and run Local Dev for your LWR site, see [Lightning Web Components Developer Guide: Preview Components with Local Dev](https://developer.salesforce.com/docs/platform/lwc/guide/get-started-test-components.html).

#### See Also

- [_Lightning Web Components Developer Guide_: Preview Components with Local Dev](https://developer.salesforce.com/docs/platform/lwc/guide/get-started-test-components.html)