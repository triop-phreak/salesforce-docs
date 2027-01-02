---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 50ccecaa98ea12fb7cdf1e982ba610c961367228b6935b84b430762815d9fd94
title: Limiting Concurrent Login in Anypoint Platform PCE
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/4.1/access-management-concurrent-login.md
canonical_url: https://docs.mulesoft.com/private-cloud/4.1/access-management-concurrent-login
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 15284d7595104daa7b6beb0ee58c1297494efaab5470dc8f92388d7b423aba35
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.1"
latest: false
---
---
product: Anypoint Platform Private Cloud Edition
version: 4.1
---

# Limiting Concurrent Login in Anypoint Platform PCE

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can limit concurrent logins to Anypoint Platform Private Cloud Edition (Anypoint Platform PCE)
so that a user can sign in from only one browser or device at a time. This applies to users in your
organization who log in to the platform to use other features (for example, to use Runtime Manager,
API Manager, or Access Management). When you limit concurrent logins, a new sign-in from another
browser or device signs the user out of the previous session.

> [!NOTE] The concurrent login limit configuration isn’t persistent. When you upgrade Anypoint
> Platform PCE, the upgrade reverts this configuration. After upgrading, repeat the steps in this
> section to restore the concurrent login limit.

## Configure Concurrent Login Limit

Run these commands in a terminal where `kubectl` is configured for your Anypoint Platform PCE
cluster and you have permissions to operate on it. No specific directory is required.

1.  Patch the authentication-server configmap:

    kubectl patch configmap authentication-server-env -p
    '{"data":{"AUTH\_SERVER\_FEATURES\_LIMITCONCURRENTSESSION":"true"}}' -n access-management

2.  Restart the authentication-server:

    kubectl rollout restart deployment authentication-server -n access-management

The concurrent login limit takes effect after you restart the authentication-server.

## See Also

- [Configuring Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/4.1/config-workflow)
