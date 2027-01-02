---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b9d1fa18180695b4e0c193efd6c20a5489fa36cfebdc74275535affe5c99a74
title: "Error: Command Failed with ENOENT"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-install-node.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-install-node.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d63e4321ac35036da3183a331ca7e46d04e06e88328908bd31fb440427a6a22
products:
  - Salesforce Platform
---

# Error: Command Failed with ENOENT

After recently installing Salesforce CLI, you get this error when you run a command such as `project generate`.

```nolang
ERROR running project generate:  Command failed with ENOENT: npm root -g --prefix /Users/johndoe/Documents/sf_workspaces/.yo-repository --loglevel error
spawnSync npm ENOENT
```

Answer: [Install Node.js](https://nodejs.org/en/download/).
