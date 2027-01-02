---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 14a198868f3c2c9b87f650dbe6b6dad030c29a45970ef604f3f8d7f96a4b3e66
title: CLI for DataGraph Load Balancers
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-cli/3.x/datagraph-load-balancer.md
canonical_url: https://docs.mulesoft.com/anypoint-cli/3.x/datagraph-load-balancer
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 398946f67260d26e953268a7662515d47cce673e124027a2c19b29589d6792dd
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 3.x
latest: false
---
---
product: Anypoint CLI
version: 3.x
---

# CLI for DataGraph Load Balancers

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><thead><tr><th>Command</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><a href="#datagraph-load-balancer-config-add">datagraph load-balancer-config add</a></p></div></div></td><td><div><div><p>Adds a dedicated load balancer configuration to Anypoint DataGraph</p></div></div></td></tr><tr><td><div><div><p><a href="#datagraph-load-balancer-config-describe">datagraph load-balancer-config describe</a></p></div></div></td><td><div><div><p>Displays a dedicated load balancer configuration for Anypoint DataGraph</p></div></div></td></tr><tr><td><div><div><p><a href="#datagraph-load-balancer-config-remove">datagraph load-balancer-config remove</a></p></div></div></td><td><div><div><p>Removes a dedicated load balancer configuration from Anypoint DataGraph</p></div></div></td></tr></tbody></table>

## datagraph load-balancer-config add

```copy
> datagraph load-balancer-config add <dlbUrl>
```

This command adds a dedicated load balancer configuration specified by `<dlbUrl>` to Anypoint
DataGraph. The `dlbUrl` is a valid URL that includes the DLB domain and the mapping rule `inputUri`.

This command accepts only the default options: `--help`, `-f`/`--fields` and `-o`/`--output`.

## datagraph load-balancer-config describe

```copy
> datagraph load-balancer-config describe [options]
```

This command displays a dedicated load balancer URL for Anypoint DataGraph.

This command accepts only the default options: `--help`, `-f`/`--fields` and `-o`/`--output`.

## datagraph load-balancer-config remove

```copy
> datagraph load-balancer-config remove [options]
```

This command removes a dedicated load balancer configuration from Anypoint DataGraph.

This command accepts only the default options: `--help`, `-f`/`--fields` and `-o`/`--output`.
