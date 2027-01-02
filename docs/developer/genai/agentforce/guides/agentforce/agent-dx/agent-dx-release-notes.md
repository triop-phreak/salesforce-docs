---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97952f6d73fddc04a7cc1e3a65ca66b75ba57a185f64558c49043f7624c4d7fc
title: Salesforce CLI Release Notes for Agentforce DX
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-dx/agent-dx-release-notes.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-release-notes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce23528a82261989e64632df5af2482f76f478ea6f7eb65bfc74ed7597ae1074
products:
  - Agentforce
---
# Salesforce CLI Release Notes for Agentforce DX

Here are the new and changed features for Agentforce DX (`sf agent` commands) in updates for Salesforce CLI.

See [Salesforce CLI Release Notes](https://github.com/forcedotcom/cli/blob/main/releasenotes/README.md) for the broader release notes for Salesforce CLI. Those release notes show details for the latest stable release and the next release candidate. They don't include the changes for the `sf agent` commands.

## Release Schedule

We publish a new stable version of Salesforce CLI on Wednesdays. At the same time, we also publish a release candidate that contains changes that are likely to appear in next week's stable release. We also publish nightly releases every night.

Run `sf version` to show the version installed on your computer.

## Update Salesforce CLI

If you installed Salesforce CLI by using the installers or TAR files, run `sf update stable` to update to the latest available stable version. Run `sf update stable-rc` to update to this week's release candidate and `sf update nightly` to update to the most recent nightly.

If you installed Salesforce CLI by using npm, run `npm install @salesforce/cli@latest --global` to install the latest stable version. Run `npm install @salesforce/cli@latest-rc --global` to install the release candidate and `npm install @salesforce/cli@nightly --global` to install the recent nightly.

For all installation methods, see [Install Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm#sfdx_setup_install_cli_olderversions) to install an earlier release.

If you use [autocomplete](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_dev_cli_autocomplete.htm), run `sf autocomplete --refresh-cache` after you update Salesforce CLI to ensure that autocomplete works correctly on any new commands.

## Additional Documentation

- [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference.htm)
- [Salesforce DX Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro.htm)
- [Salesforce CLI Plugin Developer Guide](https://github.com/salesforcecli/cli/wiki/Quick-Introduction-to-Developing-sf-Plugins)
- [Salesforce CLI Setup Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm)

## 2.162.6 (December 9, 2026) [stable-rc]

These changes are in the Salesforce CLI release candidate. We plan to include these changes in next week's official release. This list isn't final and is subject to change.

---

- NEW: Run a conversation-level test spec from a local YAML file without saving a test suite in your org, using the new `agent test conversation ephemeral` command. For example:

  ```bash
  sf agent test conversation ephemeral --spec specs/orderAgent-conversation.yaml --target-org my-org
  sf agent test conversation ephemeral --spec specs/orderAgent-conversation.yaml --result-format junit --output-dir test-results
  ```

  (plugin-agent PR [520](https://github.com/salesforcecli/plugin-agent/pull/520))

## 2.160.6 (December 2, 2026)

---

- NEW: Generate Agent Script action blocks for tools on an MCP server, and add them directly to a subagent in a local authoring bundle. For example:

  ```bash
  sf agent mcp asset afscript -o my-org -i 0Le000000000001 --tool hello_world --authoring-bundle My_Agent --subagent order_status
  ```

  (plugin-agent PR [519](https://github.com/salesforcecli/plugin-agent/pull/519))

- NEW: Create an Agentforce Express Context library from your files, wait for the files to be indexed, and add a retriever action for the library to a subagent in a local authoring bundle. For example:

  ```bash
  sf agent express-context create --file ./docs/fact-sheet.pdf --authoring-bundle My_Agent --subagent vehicles --action-label "Car Management Action" --action-description "Answers questions about car models, pricing, and specifications." --target-org my-org
  ```

  (plugin-agent PR [510](https://github.com/salesforcecli/plugin-agent/pull/510))

## 2.159.7 (November 11, 2026)

---

- NEW: Specify where an agent came from when you publish an authoring bundle. Use the new `--source-type` flag with the value `Bot` when the agent was converted from an Einstein Bot. The value is applied on the first publish only. For example:

  ```bash
  sf agent publish authoring-bundle --api-name My_Agent --source-type Bot --target-org my-org
  ```

  (plugin-agent PR [516](https://github.com/salesforcecli/plugin-agent/pull/516))

## 2.151.7 (September 23, 2026)

---

- NEW: Send typed context variables (`Boolean`, `Number`, `Object`, `List`, `Json`) when you preview an agent, instead of only `Text`. Previously, every value from `--context-variables` was sent as text, so a boolean-gated route never opened. Use the new `--context-variables-json` flag with `sf agent preview` and `sf agent preview start`. For example:

```sh
sf agent preview start --api-name My_Agent --target-org my-org \
  --context-variables-json '[{"name":"probeGate","type":"Boolean","value":true}]'
```

(plugin-agent PR [483](https://github.com/salesforcecli/plugin-agent/pull/483))

- NEW: `sf agent test results` now shows each test case's inputs, latency, and token usage in human-readable output for Agentforce Studio test runs. For example:

```sh
sf agent test results --job-id 4KBxx0000000001 --test-runner agentforce-studio --target-org my-org
```

(plugin-agent PR [481](https://github.com/salesforcecli/plugin-agent/pull/481))

- FIX: Agentforce Studio scorer status comparison is now case-insensitive, which improves test result accuracy. (plugin-agent PR [492](https://github.com/salesforcecli/plugin-agent/pull/492))

## 2.149.9 (August 26, 2026)

---

- FIX: `sf agent test run --wait` now reports an in-progress status when the wait times out. (plugin-agent PR [477](https://github.com/salesforcecli/plugin-agent/pull/477))
