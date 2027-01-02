---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f23db37729182074b5159d657bae9f36a6c01c0b3c38b8165f7d6fa90dcb689d
title: Enable CDN to Load Applications Faster
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/perf/perf-cdn.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/perf-cdn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a03ed674212c0408fa28b300f802505bc0cead881a29591fae9f66a0db8b864
products:
  - Salesforce Platform
---
# Enable CDN to Load Applications Faster

Load Lightning Experience and other apps faster by enabling Akamai’s content delivery network (CDN) to serve the static content for Lightning Component framework. A CDN generally speeds up page load time, but it also changes the source domain that serves the files. ﻿If your company has IP range restrictions for content served from Salesforce, test thoroughly before enabling this setting.

CDNs improve the load time of static content by storing cached versions in multiple geographic locations. This setting turns on CDN delivery for the static JavaScript and CSS in the Lightning Component framework. It doesn’t distribute your Salesforce data or metadata in a CDN.

This setting is disabled by default for orgs created before the Winter ’19 release, and enabled by default for new orgs and all new and existing Experience Builder sites. Lightning CDN for Experience Builder sites can’t be turned off and isn’t configurable.

1.  From Setup, enter `Session` in the Quick Find box, and then select **Session Settings**.

2.  Select the checkbox for “Enable Content Delivery Network (CDN) for Lightning Component framework”.

3.  Click **Save**.

    If you experience any issues, ask your network administrator if your company’s firewall blocks any Akamai CDN content. Ensure that `https://static.lightning.force.com` is added to any allowlist or firewall that your company operates. You can ping `static.lightning.force.com` but you can’t browse directly to the root URL at `https://static.lightning.force.com`.

    **important:** Don’t use IP addresses for network filtering because that can cause connection issues with `https://static.lightning.force.com`. IP addresses for `https://static.lightning.force.com` are dynamic and aren’t maintained in Salesforce’s list of allowed IP addresses.

**See Also**

- [_Salesforce Developers Blog:_ Enable CDN to Load Lightning Experience Faster](https://developer.salesforce.com/blogs/2023/03/enable-cdn-to-load-lightning-experience-faster)
- [_Knowledge Article:_ Salesforce IP Addresses and Domains to Allow](https://help.salesforce.com/articleView?id=000003652&type=1)
