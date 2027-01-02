---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 672c2dcdf40ded09a5d4e44234e5080f75e033df07565619488ea59b3f93a9cd
title: CLI for PDK Policy Projects
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-cli/latest/pdk-plugin.md
canonical_url: https://docs.mulesoft.com/anypoint-cli/latest/pdk-plugin
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5261886f2718860a478a717a5b27a8d93e776290048fa0fdde5e86fc6814762c
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 4.x
latest: true
---
---
product: Anypoint CLI
version: 4.x
is-latest-version: true
---

# CLI for PDK Policy Projects

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use the `policy-project` commands for creating Policy Development Kit (PDK) projects.  
See [Policy Development Kit documentation](https://docs.mulesoft.com/pdk/latest/policies-pdk-prerequisites) for more
information about developing custom policies with the PDK.

<table><colgroup><col> <col></colgroup><thead><tr><th>Command</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><a href="#policy-project-create">policy-project:create</a></p></div></div></td><td><div><div><p>Creates a custom policy definition project</p></div></div></td></tr></tbody></table>

## policy-project:create

\> policy-project:create \[flags\] <name>

Creates a custom policy definition project with the name specified in `<name>`

This command scaffolds a new project structure for developing a custom MuleSoft policy using the
Policy Development Kit (PDK).

This command accepts the [default flags](https://docs.mulesoft.com/anypoint-cli/latest/#default-options).
