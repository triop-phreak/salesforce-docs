---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44a97eb06296eb45dab9c7da9580cacab1391407ba404ecd8763f5651ca5b217
title: products Commands
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/comm-cli-reference/guides/commerce/reference/commerce/products/comm-cli-reference-commerce-products.md
canonical_url: https://developer.salesforce.com/docs/commerce/comm-cli-reference/guide/comm-cli-reference-commerce-products.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39dc26947ff70d4dec896ca042d0e16d6f40574e63792eaaa01edd45d853692a
products:
  - Commerce
---

# `products` Commands

- **[commerce:products:import](#commerceproductsimport)**


    Prepare product data files for import.

## `commerce:products:import`

Prepare product data files for import.

### Examples for `commerce:products:import`

sfdx commerce:products:import `--store-name` test-store

### Command Syntax

- `sfdx commerce:products:import`

  - : [`--json`]

    [`--loglevel` `LOGLEVEL`]

    [`-v` `TARGETDEVHUBUSERNAME`]

    [`-u` `TARGETUSERNAME`]

    [`--apiversion` `APIVERSION`]

    [`-c` `PRODUCTS-FILE-CSV`]

    [`-f` `DEFINITIONFILE`]

    [`-o` `TYPE`]

    [`-n` `STORE-NAME`]

    [`-y`]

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

- `-v` | `--targetdevhubusername` `TARGETDEVHUBUSERNAME`

  - : Optional

    A username or alias for the target Dev Hub org. Overrides the default Dev Hub org.

    Type: string

- `-u` | `--targetusername` `TARGETUSERNAME`

  - : Optional

    A username or alias for the target org. Overrides the default target org.

    Type: string

- `--apiversion` `APIVERSION`

  - : Optional

    Override the API version used for API requests made by this command.

    Type: string

- `-c` | `--products-file-csv` `PRODUCTS-FILE-CSV`

  - : Optional

    The csv file containing products to import. Pass in empty value to do product-less import.

    Type: string

    Default value: ~/.commerce/examples/csv/Alpine-small.csv

- `-f` | `--definitionfile` `DEFINITIONFILE`

  - : Optional

    Config file.

    Type: filepath

    Default value: ~/.commerce/config/store-scratch-def.json

- `-o` | `--type` `TYPE`

  - : Optional

    The type of store you want to create.

    Type: string

    Permissible values are: b2c, b2b

    Default value: b2c

- `-n` | `--store-name` `STORE-NAME`

  - : Required

    Name of the site to create.

    Type: string

    Default value: 1commerce

- `-y` | `--prompt`

  - : Optional

    If there is a file difference detected, prompt before overwriting file.

    Type: boolean
