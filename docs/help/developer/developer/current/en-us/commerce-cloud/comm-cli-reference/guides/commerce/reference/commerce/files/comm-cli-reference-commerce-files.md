---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64b17baced44ddfbfb85183b3ea56b457e77463bbb7d46de1b3b615e175313aa
title: files Commands
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/comm-cli-reference/guides/commerce/reference/commerce/files/comm-cli-reference-commerce-files.md
canonical_url: https://developer.salesforce.com/docs/commerce/comm-cli-reference/guide/comm-cli-reference-commerce-files.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62f0f783c5f74c4a8cd1d56faa2bae1b89490daba0a4f1950c94e2fed2cace07
products:
  - Commerce
---

# `files` Commands

- **[commerce:files:copy](#commercefilescopy)**


    Copy files from source to destination folder .commerce.

## `commerce:files:copy`

Copy files from source to destination folder .commerce.

### Examples for `commerce:files:copy`

sfdx commerce:files:copy -y `--copySourcePath` "~/myexamplefilesdirectory" `--filestocopy` "file1.txt,file2.txt" `--dirstocopy` "dir1,dir2,dir3"

sfdx commerce:files:copy `--prompt` `--copySourcePath` "~/myexamplefilesdirectory" `--filestocopy` "file1.txt,file2.txt" `--dirstocopy` "dir1,dir2,dir3"

sfdx commerce:files:copy `--copySourcePath` "~/myexamplefilesdirectory" `--filestocopy` "file1.txt,file2.txt" `--dirstocopy` "dir1,dir2,dir3"

### Command Syntax

- `sfdx commerce:files:copy`

  - : [`--json`]

    [`--loglevel` `LOGLEVEL`]

    [`-y`]

    `--filestocopy` `FILESTOCOPY`

    `--dirstocopy` `DIRSTOCOPY`

    `--copysourcepath` `COPYSOURCEPATH`

### Parameters

- `--json`

  - : Optional

    Format output as JSON.

    Type: boolean

- `--loglevel` `LOGLEVEL`

  - : Optional

    The logging level for this command invocation. Logs are stored in \$HOME/.sfdx/sfdx.log.

    Type: enum

    Permissible values are: trace, debug, info, warn, error, fatal, TRACE, DEBUG, INFO, WARN, ERROR, FATAL

    Default value: warn

- `-y` | `--prompt`

  - : Optional

    If there is a file difference detected, prompt before overwriting file.

    Type: boolean

- `--filestocopy` `FILESTOCOPY`

  - : Required

    Array of individual files to copy located directly in source directory.

    Type: array

- `--dirstocopy` `DIRSTOCOPY`

  - : Required

    Array of directories (including their contents) located in source directory to copy.

    Type: array

- `--copysourcepath` `COPYSOURCEPATH`

  - : Required

    Base path for files and directories to be copied from.

    Type: string
