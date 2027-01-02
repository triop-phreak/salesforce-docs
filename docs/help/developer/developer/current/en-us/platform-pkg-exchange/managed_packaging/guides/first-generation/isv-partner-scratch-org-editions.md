---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9b0d91cd76bd954bb1fc1931414c88e548fa9db6a2d740625a3ff4d49a4e380
title: Supported Scratch Org Editions for Partners
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/isv-partner-scratch-org-editions.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/isv-partner-scratch-org-editions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5961c0c9059c162c34a8fa745bfb9f306df84cc19ad38be2bd156a6a655fdb3b
products:
  - AppExchange
---

# Supported Scratch Org Editions for Partners

Create partner edition scratch orgs from a Dev Hub partner business org.

Supported partner scratch org editions include:

- Partner Developer
- Partner Enterprise
- Partner Group
- Partner Professional

Indicate the partner edition in the scratch org definition file.

```nolang
"edition": "Partner Enterprise",
```

If you attempt to create a partner scratch org and see this error, confirm that you’re using an active partner business org. Contact the [Partner Community](https://partners.salesforce.com/) for further assistance.

```nolang
ERROR:  You don't have permission to create Partner Edition organizations.
To enable this functionality, please log a case in the Partner Community.
```

License limits for partner scratch orgs are similar to partner edition orgs created in Environment Hub. Get the details on the [Partner Community](https://partners.salesforce.com/s/education/general/Partner_Orgs).
