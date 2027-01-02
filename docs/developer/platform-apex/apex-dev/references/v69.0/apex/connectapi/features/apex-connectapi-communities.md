---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3cfda624e097e0c34c783cfa96ebe22aed97d8602ca10df39d09d9b8f64fef71
title: Accessing ConnectApi Data in Experience Cloud Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/features/apex-connectapi-communities.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connectapi-communities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e157a9ffd829a1e3271a34d9879c8607d7bb4e8d447fbfe597afad917eb4daa
products:
  - Salesforce Platform
---

# Accessing `ConnectApi` Data in Experience Cloud Sites

Many `ConnectApi` methods work within the context of a single Experience Cloud site.

Many `ConnectApi` methods include _communityId_ as the first argument. If you don’t have digital experiences enabled, use `internal` or `null` for this argument.

If you have digital experiences enabled, the _communityId_ argument specifies whether to execute a method in the context of the default Experience Cloud site (by specifying `internal` or `null`) or in the context of a specific site (by specifying an ID). Any entity, such as a comment or a feed item, referred to by other arguments in the method must be in the specified site. The ID is included in URLs returned in the output.

Some `ConnectApi` methods include _siteId_ as an argument. Unlike _communityId_, if you don’t have digital experiences enabled, you can’t use these methods. The site ID is included in URLs returned in the output.

Most URLs returned in `ConnectApi` output objects are Connect REST API resources.

If you specify an ID, URLs returned in the output use the following format, where _communityId_ and _resource_ are placeholder values:



```apex
/connect/communities/communityId/resource
```

If you specify `internal`, URLs returned in the output use the same format:



```apex
/connect/communities/internal/resource
```

If you specify `null`, URLs returned in the output use one of these formats:



```apex
/chatter/resource

/connect/resource
```
