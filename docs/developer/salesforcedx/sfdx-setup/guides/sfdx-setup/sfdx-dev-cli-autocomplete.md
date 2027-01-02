---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08738bf126d8c482887b3e309fb828b8787efd56e0f65997702fc546c76104cf
title: Autocomplete Salesforce CLI Commands and Flags
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-dev-cli-autocomplete.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-dev-cli-autocomplete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe80821b1984998a1f8d51f24db67a9a19732a2d7c97a18c67c8f8931092318f
products:
  - Salesforce Platform
---

# Autocomplete Salesforce CLI Commands and Flags

Use autocomplete to quickly find the exact Salesforce CLI command and flag you want to execute.

You must set up the autocomplete feature before you can use it. Autocomplete supports these shells:

- Bash: macOS and Linux
- Z shell (`zsh`): macOS and Linux
- PowerShell: Typically used on Microsoft Windows, although you can also install PowerShell on macOS and Linux.

## Configure Autocomplete

The CLI command to configure autocomplete is the same on all shells. But the output of the command, which provides the next steps, differs depending on the shell you’re on.

1.  Open a terminal window (macOS and Linux) or Powershell command window (Windows).

2.  Run this command, which builds the autocomplete cache on your computer:

    ```nolang
    sf autocomplete
    ```

3.  Follow the displayed instructions, which reflect the shell you’re currently using.

If autocomplete doesn’t work immediately after configuration, open a new terminal or command window and try again.

After you update Salesforce CLI to a new version, run `sf autocomplete --refresh-cache` to ensure that autocomplete works correctly on any new commands.

## Use Autocomplete

Partially type a Salesforce CLI command and then press Tab to autocomplete it. The autocomplete feature also works on Salesforce CLI flags and their values. Depending on the shell you're using, you might have to type Tab twice to get completion suggestions; keep tabbing until you see something.

Let’s look at some examples using Z shell (`zsh`). In a terminal or command window, type `sf`, a space, and then `<TAB>` until you see the full list of top-level topics and commands with their summaries.

![zsh terminal showing autocomplete suggestions for 'sf' Tab.](https://developer.salesforce.com/media/sfdx-setup/sfdx_setup_autocomplete_start.png)

Let’s say you want to deploy metadata from your Salesforce DX project; the `project` topic looks promising! To see the list of sub-topics under `project`, type the letters `pr` and then press Tab.

![zsh terminal showing autocomplete suggestions for 'sf project' Tab.](https://developer.salesforce.com/media/sfdx-setup/sfdx_setup_autocomplete_project.png)

The output includes a `deploy` sub-topic; we’re getting there! To drill down, type the letters `dep` and press Tab, and the commands in the `deploy` sub-topic are displayed. Keep typing and tabbing this way until you get to the full command to deploy metadata, which is `project deploy start`.

Now that you found the correct command, you probably now want to see the available flags. Simply type `-` (hyphen) and press Tab to see the full list of flags, with their short and long names and summaries:

![zsh terminal showing autocomplete suggestions for 'sf project deploy start -' Tab.](https://developer.salesforce.com/media/sfdx-setup/sfdx_setup_autocomplete_flags.png)

Type the first letter of a flag, then press Tab until you’ve autocompleted the flag name.

You can also use autocomplete to specify a value for some flags. For example, if your current directory is a Salesforce DX project and you want to specify a manifest file for the `--manifest` flag, press Tab after the flag to see a list of files. Then enter the first letter and Tab until you complete the name of the file, such as `package.xml`.

![zsh terminal showing autocomplete suggestions for 'sf project deploy start --manifest' Tab.](https://developer.salesforce.com/media/sfdx-setup/sfdx_setup_autocomplete_files.png)

**See Also**

- [PowerShell Documentation](https://learn.microsoft.com/en-us/powershell/)
