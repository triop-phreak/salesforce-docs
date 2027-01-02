---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9ca63fc31c24a57c00629de0d3b832bcbae22c3070a5b3d0f5f54e0bb1d0bf8
title: Using the Content Migration Tool Command Line Interface
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/cmt-command_line.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/cmt-command_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 171eb68921d3807c2ab97919f729340a28c4187afba143c97b0077f3de1950c1
description: Reference for the Content Migration Tool tabcmt.cmd command-line interface for migrate, license, and update.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Using the Tableau Content Migration Tool Command Line Interface

The Tableau Content Migration Tool includes a command line interface, `tabcmt.cmd`, located in the installation folder. The default installation folder is `%PROGRAMFILES%\Tableau\Tableau Content Migration Tool` (32-bit Windows) or `%PROGRAMFILES(x86)%\Tableau\Tableau Content Migration Tool` (64-bit Windows).

**Note:** The `tabcmt.cmd` utility is not the same as the Content Migration Tool console runner, `tabcmt-runner.exe`. The console runner is a separate command line utility used for running migrations from the command line. For information on using the Content Migration Tool console runner, see [Using the Tableau Content Migration Tool Console Runner](https://help.tableau.com/v0.0/server/en-us/cmt-deployment_console_runner.htm).

Here are the commands that can be used with the `tabcmt` command line:

- [migrate](#migrate)
- [help](#help)
- [update](#update)
- [version](#version)

## migrate

Opens a migration plan file to the migrate step in the GUI:

tabcmt migrate <plan file>

## help

Shows general help about the command line interface and the available commands.

### Examples

Show all commands available:

tabcmt help

Show help and usage information for a specific command:

tabcmt help <command>

## license

Deprecated in July 2022.

This command is only applicable for legacy licenses. Manages the application license for the current user.

### Examples

Show the current license information:

tabcmt license

Remove/deactivate the current license:

edt license remove

Set/activate a serial key or offline license key:

tabcmt license <key>

Set/activate using a license file:

tabcmt license <file path> \[--passphrase=<password>\]

## update

Manages the options for application updates.

### Examples

Show the current update settings:

tabcmt update

Enable or disable the automatic update notifications:

tabcmt update --disabled=<true|false>

Set the URL to detect/download updates from:

tabcmt update --url=<url>

Enable or disable showing beta updates. Set to false to only show stable release updates.

tabcmt update --beta=<true|false>

## version

Shows the current application version information.

tabcmt version

## Who can do this

To use the command line interface, you must have all the following:

- Administrator permissions on the Content Migration Tool machine.
- Tableau site user account with an Explorer role or higher.
- View and Download Workbook/Save a Copy permissions on the source site.
- Publishing rights for the destination site.