---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3e7a93556fafeefc4daba5e1beef9921a4e4ccf4b5ad085c98c102a557dfd59d
title: CLI for Hybrid Application Alerts
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-cli/3.x/standalone-alerts.md
canonical_url: https://docs.mulesoft.com/anypoint-cli/3.x/standalone-alerts
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 42b679eba0f33999b3d97fbcc9313fd3045729e7e39207107d260acbf722cfa7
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

# CLI for Hybrid Application Alerts

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use these commands to control alerts for apps that are deployed to your local Mule server and
managed with Runtime Manager.

<table><colgroup><col> <col></colgroup><thead><tr><th>Command</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><a href="#runtime-mgr-standalone-alert-describe">runtime-mgr standalone-alert describe</a></p></div></div></td><td><div><div><p>Describes an alert</p></div></div></td></tr><tr><td><div><div><p><a href="#runtime-mgr-standalone-alert-create">runtime-mgr standalone-alert create</a></p></div></div></td><td><div><div><p>Creates new alert for standalone runtime</p></div></div></td></tr><tr><td><div><div><p><a href="#runtime-mgr-standalone-alert-modify">runtime-mgr standalone-alert modify</a></p></div></div></td><td><div><div><p>Modifies alert for standalone runtime</p></div></div></td></tr><tr><td><div><div><p><a href="#runtime-mgr-standalone-alert-list">runtime-mgr standalone-alert list</a></p></div></div></td><td><div><div><p>Lists all alerts for standalone runtimes in the environment</p></div></div></td></tr></tbody></table>

## runtime-mgr standalone-alert describe

\> runtime-mgr standalone-alert describe \[options\] <alertId>

This command describes the alert passed in `alertId`.

This command accepts only the default options: `--help`, `-f`/`--fields` and `-o`/`--output`.

## runtime-mgr standalone-alert create

\> runtime-mgr standalone-alert create \[options\] <name>

This command creates a new alert for a standalone runtime with the ID passed in `name`. The alert
`name` is limited to 256 characters.

Besides the default `--help`, `-f`/`--fields` and `-o`/`--output` options, this command also takes:

<table><colgroup><col> <col></colgroup><thead><tr><th>Option</th><th>Description</th></tr></thead><tbody><tr><td><p><code>--severity &lt;val&gt;</code></p></td><td><p>Alert severity</p></td></tr><tr><td><p><code>--resourceType &lt;type&gt;</code></p></td><td><p>Alert resource type</p></td></tr><tr><td><p><code>--resource [id]</code></p></td><td><p>Alert resource ID. Can be used multiple types. If not provided alert triggers for all resources. Depending on <code>resourceType</code> resource can be application, server, server-group or cluster.</p></td></tr><tr><td><p><code>--condition &lt;val&gt;</code></p></td><td><p>Alert trigger condition</p></td></tr><tr><td><p><code>--period [minutes]</code></p></td><td><p>Condition duration in minutes</p></td></tr><tr><td><p><code>--threshold [num]</code></p></td><td><p>Condition threshold number</p></td></tr><tr><td><p><code>--operator [type]</code></p></td><td><p>Condition operator explaining values relation to threshold.</p></td></tr><tr><td><p><code>--subject &lt;string&gt;</code></p></td><td><p>Alert notification email subject</p></td></tr><tr><td><p><code>--content &lt;string&gt;</code></p></td><td><p>Alert notification email body</p></td></tr><tr><td><p><code>--recipient [username]</code></p></td><td><p>Username to send alert notification to. Can be used multiple times to specify up to 20 platform user IDs.</p></td></tr><tr><td><p><code>--email [emailAddress]</code></p></td><td><p>Email address to send alert notification to. Can be used multiple times to specify up to 20 email addresses.</p></td></tr></tbody></table>

## runtime-mgr standalone-alert modify

\> runtime-mgr standalone-alert modify \[options\] <alertId>

This command modifies the alert passed in `alertId`.

Besides the default `--help`, `-f`/`--fields` and `-o`/`--output` options, this command also takes:

<table><colgroup><col> <col></colgroup><thead><tr><th>Option</th><th>Description</th></tr></thead><tbody><tr><td><p><code>--name &lt;value&gt;</code></p></td><td><p>Alert name</p></td></tr><tr><td><p><code>--severity &lt;value&gt;</code></p></td><td><p>Alert severity</p></td></tr><tr><td><p><code>--resourceType &lt;type&gt;</code></p></td><td><p>Alert resource type</p></td></tr><tr><td><p><code>--resource [id]</code></p></td><td><p>Alert resource ID. Can be used multiple types. If not provided alert triggers for all resources. Depending on <code>resourceType</code> resource can be application, server, server-group or cluster.</p></td></tr><tr><td><p><code>--condition &lt;value&gt;</code></p></td><td><p>Alert trigger condition</p></td></tr><tr><td><p><code>--period [minutes]</code></p></td><td><p>Condition duration in minutes</p></td></tr><tr><td><p><code>--threshold [num]</code></p></td><td><p>Condition threshold number</p></td></tr><tr><td><p><code>--operator [type]</code></p></td><td><p>Condition operator explaining values relation to threshold.</p></td></tr><tr><td><p><code>--subject &lt;string&gt;</code></p></td><td><p>Alert notification email subject</p></td></tr><tr><td><p><code>--content &lt;string&gt;</code></p></td><td><p>Alert notification email body</p></td></tr><tr><td><p><code>--recipient [username]</code></p></td><td><p>Username to send alert notification to. Can be used multiple times to specify up to 20 platform user IDs.</p></td></tr><tr><td><p><code>--email [emailAddress]</code></p></td><td><p>Email address to send alert notification to. Can be used multiple times to specify up to 20 email addresses.</p></td></tr></tbody></table>

## runtime-mgr standalone-alert list

\> runtime-mgr standalone-alert list \[options\]

This command lists all alerts for standalone Mules in the current environment.

This command accepts only the default options: `--help`, `-f`/`--fields` and `-o`/`--output`.
