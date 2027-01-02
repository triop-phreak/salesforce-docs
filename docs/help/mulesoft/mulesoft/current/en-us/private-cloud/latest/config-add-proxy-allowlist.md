---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e3bfc40d721a7d7cd505d927fd39feb282ef7eb25ae7305a2e21d74a82325765
title: Allowing Addresses for API Platform Proxies
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/latest/config-add-proxy-allowlist.md
canonical_url: https://docs.mulesoft.com/private-cloud/latest/config-add-proxy-allowlist
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e6d3f6a98079226c81a5f76c68822c39c537c05496322a38c2e602cbe0174232
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.3"
latest: true
---
---
product: Anypoint Platform Private Cloud Edition
version: 4.3
is-latest-version: true
---

# Allowing Addresses for API Platform Proxies

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To allow addresses in Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) version 4.0
and later, follow these steps:

1.  From the api-manager/api-platform-web-env configmap verify if `APW_FEATURES_PROXYWHITELIST` is
    set to `true` by running the following command:

`kubectl get cm -n api-manager api-platform-web-env -o jsonpath={.data.APW_FEATURES_PROXYWHITELIST} true`

2.  If the response is not `true`, then set the value to `true` running the following command:

`kubectl patch cm -n api-manager api-platform-web-env -p '{"data":{"APW_FEATURES_PROXYWHITELIST": "true" }}`

3.  Update the `APW_PROXYWHITELIST_RULES` in the same configmap by running the following command to
    patch the configmap with desired allow list rules:

`kubectl patch cm -n api-manager api-platform-web-env -p '{"data":{"APW_PROXYWHITELIST_RULES": ".**\\.somewhere\\.com,.**\\.somewhereelse\\.com" }}`

The previous example shows how to allow requests to `.somewhere.com/` and `.somewhereelse.com/`
domains, where `*` is any part of a DNS name or URL, then list the rules separated by commas.

4.  Verify the patch was applied correctly. After confirmed, re-create the pods to ensure each node
    in the cluster uses the most recent configuration by running this command:

`kubectl delete pod -n api-manager -l component=api-platform-web`

## See Also

- [Managing Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/operating-about)
