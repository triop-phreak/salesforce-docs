---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b963978e5501aa877bf7604cca750a0fbc49bc68f19130694f87185706ddc126
title: Refresh Licenses for a Managed Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/lma/lma-refresh-licenses.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-refresh-licenses.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1169fcc81d8f224a3cc5ab29e81e8e2c45df97f65b69605ebadf4f9d53011856
products:
  - AppExchange
---

# Refresh Licenses for a Managed Package

To sync all license records for a package across all subscriber installations, you refresh the license. Refreshing the license can also resolve discrepancies between the number of licenses in a subscriber’s org and the number displayed in the License Management App (LMA). Refreshing is required when you move the LMA to a different org.

**note:** For each package, you can refresh licenses only one time per week.

1.  From the LMA, select the **Packages** tab.

2.  Open the package record.

3.  Click **Refresh Licenses**. In Lightning Experience, Refresh Licenses is located in the dropdown menu.
