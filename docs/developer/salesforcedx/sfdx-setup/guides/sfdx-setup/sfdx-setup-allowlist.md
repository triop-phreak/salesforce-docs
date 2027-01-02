---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5eac618bd2137c059615859ab72cdfe2ac68755ec171ef750f54586223a3237
title: Install Trusted Unsigned Plugins Automatically
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-allowlist.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-allowlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc48a5fffcf65e39662a0ce577e63a753a2e271306f3cbc067c5bb3a75836ec0
products:
  - Salesforce Platform
---

# Install Trusted Unsigned Plugins Automatically

When you install a plugin with the `sf plugins install` command, Salesforce CLI first verifies its digital signature. If the plugin provides a valid signature, the CLI installs it. Otherwise, Salesforce CLI doesn't install it until you answer a warning prompt and acknowledge that you understand the risks. This process works well when you install a plugin interactively at the command line, but can prevent a batch job from completing. To automatically install a plugin without prompting, even when unsigned, create an allowlist file on your local file system and add the plugins you trust.

**note:** After you install a plugin and run one of its commands in a terminal, the command runs with your user privileges. As a result, the command can read encrypted data, communicate with any Salesforce org you authenticated to, or remove files in your home directory. Install only unsigned and unverified plugins that you trust.

1.  Create a file called unsignedPluginAllowList.json and put it in one of these directories:

    - (Linux and macOS): \$HOME/.config/sf
    - (Windows) Depending on your Windows configuration, either C:\Users\username\.config\sf or %LOCALAPPDATA%\sf

2.  Add the names of the plugins you trust to the JSON file in a simple array of strings. For example:

    ```nolang
    [
        "sfdx-templates",
        "salesforce-cmdt",
        ...
    ]
    ```
