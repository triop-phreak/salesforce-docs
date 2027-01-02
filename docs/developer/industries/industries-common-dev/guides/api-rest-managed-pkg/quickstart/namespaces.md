---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4766868b6040de295100e6fb43ba61b2d5d6e5d6c9a3fcc6f47dd78f528ed7e4
title: Namespaces
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/api-rest-managed-pkg/quickstart/namespaces.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/namespaces.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a96761f05fb1421267f917daea31fdd3186880cbd8895934fe49aa4f6fb329f
products:
  - Industry Solutions
---

# Namespaces

Check if your org has a namespace. If it does, include the namespace in every REST call you make. Only Developer Edition orgs can have namespaces. If you’re not using a DE org, you don’t have to use an org namespace in your REST requests.

1.  Enter `Package` in the Quick Find box or select **Create** | **Packages** from Setup.
2.  Look at the Namespace Prefix value on the Packages page. If the namespace is set, use that name in your REST calls.
