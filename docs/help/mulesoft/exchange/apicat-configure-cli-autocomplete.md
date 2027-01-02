---
product: Exchange
---

# Configuring Command Autocompletion

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The `api-catalog-cli autocomplete` command enables you to configure completion for API Catalog CLI
commands.

To configure command autocompletion:

- If you are using a Bash shell:

  1.  Run `api-catalog autocomplete bash`. This creates a cache and displays configuration and test
      instructions.

  2.  Follow the instructions that are displayed by the command:

      1. Add the autocomplete env var to your bash profile and source it
         $ printf "eval $(api-catalog autocomplete:script bash)" >> ~/.bashrc; source ~/.bashrc

      NOTE: If your terminal starts as a login shell you may need to print the init script into
      ~/.bash\_profile or ~/.profile.

      2. Test it out, e.g.: $ api-catalog <TAB><TAB>                 # Command completion
        $
         api-catalog \[command\] --<TAB><TAB> # Flag completion

- If you are using a Z shell:

  1.  Run `api-catalog autocomplete zsh`. This creates a cache and displays configuration and test
      instructions.

  2.  Follow the instructions that are displayed by the command:

      1. Add the autocomplete env var to your zsh profile and source it $ printf "eval $(api-catalog
         autocomplete:script zsh)" >> ~/.zshrc; source ~/.zshrc

      NOTE: After sourcing, you can run \`$ compaudit -D\` to ensure that no permissions conflicts
      are present

      2. Test it out, e.g.: $ api-catalog <TAB>                 # Command completion
        $
         api-catalog \[command\] --<TAB> # Flag completion

## api-catalog autocomplete

$ api-catalog autocomplete \[flags\]

This command accepts the following flags:

<table><colgroup><col> <col></colgroup><thead><tr><th>Flag</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>blank</p></div></div></td><td><div><div><p>Displays instructions for configuring autocompletion</p></div></div></td></tr><tr><td><div><div><p>bash</p></div></div></td><td><div><div><p>Installs autocompletion using Bash shell settings</p></div></div></td></tr><tr><td><div><div><p>zsh</p></div></div></td><td><div><div><p>Installs autocompletion using Z shell settings</p></div></div></td></tr><tr><td><div><div><p>-r, --refresh cache</p></div></div></td><td><div><div><p>Removes the current autocompletion configuration. Use this before running the command with a different shell type.</p></div></div></td></tr></tbody></table>

**Examples**

$ api-catalog autocomplete
$ api-catalog autocomplete bash $ api-catalog autocomplete zsh
$
api-catalog autocomplete --refresh-cache

> [!WARNING] The API Catalog CLI autocomplete plugin is not currently supported in Windows.
