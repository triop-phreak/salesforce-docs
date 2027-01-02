---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4eae8a0162eb2a74381af7a35d500d011d234728c5eb41b7b8bf508afedf134
title: Debug a Command with the --dev-debug Flag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-trouble-dev-debug.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-trouble-dev-debug.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f2e9eb1377e8ee719e22acbcd7acc88603595c3d1d0247362a1cf77f1c19233
products:
  - Salesforce Platform
---
# Debug a Command with the --dev-debug Flag

When a Salesforce CLI command fails with an unhelpful error, run it again with the global `--dev-debug` flag to print detailed trace logs and full stack traces.

`--dev-debug` is a global flag, so you can add it to any `sf` command. It's most useful when you want to:

- See a full stack trace instead of a single-line error message.
- Diagnose plugin loading or version conflicts. The output lists every installed plugin and where it's resolved from.
- Gather detailed logs to attach to a [GitHub issue](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-trouble-gh-issues.md) or provide to Salesforce Customer Support.

## How To Use --dev-debug

Add `--dev-debug` to the command you're debugging. This example debugs a config command:

```nolang
sf config get target-org --dev-debug
```

The flag prints verbose `TRACE` and `DEBUG` logs to the console. Under the hood, it sets these environment variables for the single command run:

| Environment Variable | Value |
| --- | --- |
| `DEBUG` | `*` (all namespaces) |
| `SF_DEBUG` | `1` |
| `SF_ENV` | `development` |
| `SF_LOG_LEVEL` | `trace`, unless you already set it |

Because `--dev-debug` sets `SF_LOG_LEVEL` only when it's not already set, you can raise the threshold to reduce noise. This example logs at the `debug` level and above rather than `trace`:

```nolang
SF_LOG_LEVEL=debug sf config get target-org --dev-debug
```

## How To Filter the Output with --debug-filter

`--dev-debug` output is verbose. To show only the log namespaces you care about, add the `--debug-filter` flag and a pattern. Each log line shows its namespace in parentheses, such as `sf:oclif:config`.

You must use `--debug-filter` together with `--dev-debug`. On its own, `--debug-filter` returns a `Nonexistent flag` error.

This example shows only the `sf:oclif:config` namespace and its children:

```nolang
sf config get target-org --dev-debug --debug-filter "sf:oclif:config"
```

The pattern supports standard debug-namespace syntax. Quote the pattern so your shell doesn't expand the `*` character.

| Pattern | Result |
| --- | --- |
| `"sf:oclif:*"` | Every namespace under `sf:oclif`. |
| `"sf:oclif:config,sf-startup"` | Two namespaces, separated by a comma. |
| `"sf:*,-sf:oclif:*"` | Every `sf:` namespace except `sf:oclif`. Prefix a namespace with `-` to exclude it. |

## What Else To Know

- Salesforce CLI always writes these logs to a rotating file in the `~/.sf` directory, such as `~/.sf/sf-2026-09-25.log`, whether or not you use `--dev-debug`. Use the flag when you want the logs in the console in real time.
- By default, `--dev-debug` logs go to `stdout`. To send them to `stderr` instead, and keep `stdout` clean for `--json` output, set the `SF_LOG_STDERR` environment variable to `true`.
- `--dev-debug` changes only what the command logs, not what it does.
