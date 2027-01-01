---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc205d13e9f713c9ba4282f5d38e89702b220820bb718480c8fd1ae66dcf4139
title: Build the Resource URL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/intro_building_url.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_building_url.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58c0fdd23c228f23600ebcd4b7670d07f3b8bf9c1ba9cd16df9ac5157a9c48bf
products:
  - Salesforce Platform
---

# Build the Resource URL

Access Connect REST API resources by using the URI for your company's instance, combined with version and Experience Cloud site information, and the URI for the resource.

For example, building a URL without Experience Cloud sites, your instance is:

```
https://{instanceName}
```

And the version information is:

```
/services/data/v69.0
```

And the resource is:

```
/chatter/feeds/news/me/feed-elements
```

Put together, the full URL is:

```
https://{instanceName}/services/data/v69.0/chatter/
feeds/news/me/feed-elements
```

To access resources that are part of an Experience Cloud site, use this path after the version information and before the resource:

```
/connect/communities/{communityId}
```

For example, the following full URL accesses a news feed resource in a site:

```
https://{instanceName}/services/data/v69.0/connect
/communities/{communityId}/chatter/feeds/news/me/feed-elements
```

To access resources in the default Experience Cloud site, use the `internal` shortcut as the site ID:

```
/connect/communities/internal
```

You can use the `internal` shortcut even if digital experiences isn’t enabled. For example, if you’re developing an application for multiple orgs, not all of which use Experience Cloud sites, you can use this shortcut.

The response bodies include URLs with `/connect/communities/internal`. This format enables you to perform string interpolation when referencing Experience Cloud sites.

To access resources in the default Experience Cloud site, you can also use the `/chatter` resources directly (without `/connect/communities/internal`). The response bodies don’t include URLs with `/connect/communities/internal`.

In addition, you can use your org’s URL for an Experience Cloud site to access resources in it. For example:

```
https://{myDomainName}.my.site.com/{sitePath}/services/data/v69.0/connect
/communities/{communityId}/chatter/feeds/news/me/feed-elements
```

**note:** To query resources from your Salesforce org where Experience Cloud sites have same-named objects, such as Groups, you must make the request from your Experience Cloud site. My Domain name or site-specific resources are returned.
