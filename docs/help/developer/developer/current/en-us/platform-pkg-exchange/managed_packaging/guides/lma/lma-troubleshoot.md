---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea482661994fed519e32d7d6808278c3f06db8c3fca3defcae69c290393f6e88
title: Troubleshoot the License Management App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/lma/lma-troubleshoot.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-troubleshoot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24b205a1a0b03cd65d70b3fd2fc5403a19346595022ae0fdfa02423156180f63
products:
  - AppExchange
---

# Troubleshoot the License Management App

If you’re experiencing issues with the License Management App, review these troubleshooting tips.

| Availability                                                              |
| ------------------------------------------------------------------------- |
| Available in: both Salesforce Classic and Lightning Experience            |
| Available in: **Enterprise**, **Performance**, and **Unlimited** Editions |

- **[Leads and Licenses Aren’t Being Created in the License Management App](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-troubleshoot-no-leads-licenses.md)**


    When a customer installs your package, leads and license records are created. If these records aren’t being created, review these configurations in the License Management Org (LMO). If you resolve your issue using one of these recommendations, your missing licenses appear in the LMA within a few days.

- **[Proxy User Has Deactivated Message in the LMA](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-troubleshoot-proxy-user.md)**


    If you’re editing a license and see a “proxy user has deactivated” message, it's possible that the subscriber org is locked, deleted, or disabled.
