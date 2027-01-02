---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87a4fc30ac1208546bf75558def1be710c23cd1fcdb7f420a4420b099b58ea2d
title: examples Commands
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/comm-cli-reference/guides/commerce/reference/commerce/examples/comm-cli-reference-commerce-examples.md
canonical_url: https://developer.salesforce.com/docs/commerce/comm-cli-reference/guide/comm-cli-reference-commerce-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ebcddf5445fd13e5018b61ebadd4069fce8c000bda8b2b9c2b556c0534475dc
products:
  - Commerce
---

# `examples` Commands



-   **[commerce:examples:convert](#commerceexamplesconvert)**  


    Convert repo examples to SFDX scratch org.


## `commerce:examples:convert`

Convert repo examples to SFDX scratch org.

### Examples for `commerce:examples:convert`

sfdx commerce:examples:convert -f store-scratch-def.json

### Command Syntax

- `sfdx commerce:examples:convert`

    - : [`--json`]

      [`--loglevel` `LOGLEVEL`]

      [`-f` `DEFINITIONFILE`]

      [`-d` `OUTPUTDIR`]

      [`-p` `SOURCEPATH`]

      [`-o` `TYPE`]

      [`-y`]

      [`-n` `STORE-NAME`]

### Parameters

- `--json`

    - : Optional

      Format output as JSON.

      Type: boolean

- `--loglevel` `LOGLEVEL`

    - : Optional

      The logging level for this command invocation. Logs are stored in $HOME/.sfdx/sfdx.log.

      Type: enum

      Permissible values are: trace, debug, info, warn, error, fatal, TRACE, DEBUG, INFO, WARN, ERROR, FATAL

      Default value: warn

- `-f` | `--definitionfile` `DEFINITIONFILE`

    - : Optional

      Config file.

      Type: filepath

      Default value: ~/.commerce/config/store-scratch-def.json

- `-d` | `--outputdir` `OUTPUTDIR`

    - : Optional

      Directory to output the conversion.

      Type: string

      Default value: ~/.commerce/force-app

- `-p` | `--sourcepath` `SOURCEPATH`

    - : Optional

      Files to convert.

      Type: string

- `-o` | `--type` `TYPE`

    - : Optional

      The type of store you want to create.

      Type: string

      Permissible values are: b2c, b2b

      Default value: b2c

- `-y` | `--prompt`

    - : Optional

      If there is a file difference detected, prompt before overwriting file.

      Type: boolean

- `-n` | `--store-name` `STORE-NAME`

    - : Required

      Name of the site to create.

      Type: string

      Default value: 1commerce

