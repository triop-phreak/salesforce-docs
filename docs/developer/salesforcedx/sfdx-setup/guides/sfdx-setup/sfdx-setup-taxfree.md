---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32d3e30fc40774292136657d4dee43f2c327f577a6bc70f3c6f57ff83b07803e
title: Specify Topics and Commands in Any Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-taxfree.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-taxfree.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e6f9a4d2f6cf45434229f76e9691f640ec9b7c81c3d2a60bd12f559459c4b0e
products:
  - Salesforce Platform
---

# Specify Topics and Commands in Any Order

When you type a command at a terminal or command prompt, you can enter the topics and commands in any order. Salesforce CLI determines which command you mean and automatically runs it without errors.

For example, let's say you want to log into an org using JWT but you forgot the exact command. All of these commands work without returning a `Command not found` error:

```nolang
sf login org jwt <flags>
sf org login jwt <flags>
sf jwt org login <flags>
```

If you remember only parts of a command, run the partial command anyway to see a list of all the commands that contain the parts. Use arrows to highlight the one you want, then press return to choose it.

For example, when you type `sf list`, you see this dialogue where you can choose the command you want:

```nolang
 sf list
? Which of these commands do you mean (Use arrow keys)
❯ community list template         Retrieve the list of templates available in your org.
  env list                        List the environments you’ve created or logged into.
  env logdrain list               List log drains connected to a specified environment.
  env var list                    List your environment's config vars in a table.
  org list shape                  List all org shapes you’ve created.
  org list snapshot               List scratch org snapshots.
  package installed list          List the org’s installed packages.
```

To narrow down a long list of possible commands, provide a flag. For example, if you run `sf list --all`, it displays only the `env list` and `org list` commands because they’re the only ones that have the `--all` flag.

Each command still has a canonical signature, which we use in the `--help` examples and to organize the Salesforce CLI Command Reference.

**See Also**

- [_Salesforce CLI Command Reference_](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference.html)
