---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 803c1eb8b0b8306d80e086145f14155138d25145b04d535988a35c3118de9c49
title: View Package Details for a Second-Generation Managed Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/sfdx-dev-dev2gp-view-pkg-details.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-view-pkg-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11b9ef17f008182d71f7b0b86c2714f33d5e50e03fffef9aaea4dc423cc800a8
products:
  - AppExchange
---

# View Package Details for a Second-Generation Managed Package

View the details of previously created second-generation managed packages from the command line.

To display a list of all packages in the Dev Hub org, use this command.

```nolang
sf package list --target-dev-hub my-hub
```

You can view the namespace, package name, ID, and other details in the output.

```nolang

Namespace Prefix  Name              Id                  Alias         Description  Type
───────────────   ────────────────  ──────────────────  ────────────  ───────────  ───────
db_exp_manager    Expenser App      0HoB00000004CzRKAU  Expenser App               Managed
db_exp_manager    Expenser Logic    0HoB00000004CzMKAU  Expenser Logic             Managed
db_exp_manager    Expenser Schema   0HoB00000004CzHKAU  Expenser Schema            Managed
```

Include optional parameters to filter the list results based on the modification date, creation date, and to order by specific fields or package IDs. To limit the details, use `--concise`.

To show expanded details, use `--verbose` The verbose parameter displays these additional details.

- Created By
- Error Notification Username
- Subscriber Package ID
