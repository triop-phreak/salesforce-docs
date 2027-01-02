---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30c4b271040653794d63908de81285d47d58a035dbb93d691479b6031d705f53
title: Connect to Experience Cloud Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/quickstart_communities.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/quickstart_communities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41a76a7cc44b496920d0e454523456226b20dd9578eb4ee28ed093708a5943dd
products:
  - Salesforce Platform
---

# Connect to Experience Cloud Sites

To use OAuth to connect to an Experience Cloud site, use the full path to the site URL.

To authenticate a user using the authorize URL, replace the `{myDomainName}.my.salesforce.com` host name with the full path to the site URL. This URL example is the non-site URL.

```
https://{myDomainName}.my.salesforce.com/services/oauth2/authorize?response_type=token&client_id={yourAppId}&redirect_uri={yourRedirectUris}
```

This URL example is the site URL.

```
https://{myDomainName}.my.site.com/services/oauth2/authorize?response_type=token&client_id={yourAppId}&redirect_uri={yourRedirectUri}
```

When implemented successfully, this URL directs users to your app’s branded login page. After they authorize the app, set a user access token and a refresh token for future authentication. In requests for the token endpoint, replace the host with the site.

```
https://{myDomainName}.my.site.com/services/oauth2/token
```

To request a Connect REST API resource, use the site URL and specify the site ID.

```
https://{myDomainName}.my.site.com/services/data/v69.0/connect/communities/{communityId}/chatter/feeds/news/me/feed-elements
```

Alternately, you can replace the host name with the full path to the site URL.

```
https://{myDomainName}.my.site.com/{sitePath}/services/data/v69.0/connect/communities/{communityId}/chatter/feeds/news/me/feed-elements
```
