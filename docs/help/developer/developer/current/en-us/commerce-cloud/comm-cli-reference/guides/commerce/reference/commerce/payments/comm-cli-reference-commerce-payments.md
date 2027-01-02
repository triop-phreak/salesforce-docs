---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8a50b3c725686d521e1e63d7d25e368529702029c5fc9bafff575bb0ef755cb
title: payments Commands
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/comm-cli-reference/guides/commerce/reference/commerce/payments/comm-cli-reference-commerce-payments.md
canonical_url: https://developer.salesforce.com/docs/commerce/comm-cli-reference/guide/comm-cli-reference-commerce-payments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd575b536b17204fca5f07f43ea1db2019c40211cb2b6bec7e498acc9a60ed0a
products:
  - Commerce
---

# `payments` Commands



-   **[commerce:payments:quickstart:setup](#commercepaymentsquickstartsetup)**  


    Set up a new Payment Gateway.


## `commerce:payments:quickstart:setup`

Set up a new Payment Gateway.

### Examples for `commerce:payments:quickstart:setup`

sfdx commerce:payments:quickstart:setup -p Stripe

### Command Syntax

- `sfdx commerce:payments:quickstart:setup`

    - : [`--json`]

      [`--loglevel` `LOGLEVEL`]

      [`-u` `TARGETUSERNAME`]

      [`--apiversion` `APIVERSION`]

      [`-p` `PAYMENT-ADAPTER`]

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

- `-u` | `--targetusername` `TARGETUSERNAME`

    - : Optional

      A username or alias for the target org. Overrides the default target org.

      Type: string

- `--apiversion` `APIVERSION`

    - : Optional

      Override the API version used for API requests made by this command.

      Type: string

- `-p` | `--payment-adapter` `PAYMENT-ADAPTER`

    - : Optional

      Payment Adapter.

      Type: string

      Default value: Stripe

- `-n` | `--store-name` `STORE-NAME`

    - : Required

      Name of the site to create.

      Type: string

      Default value: 1commerce

