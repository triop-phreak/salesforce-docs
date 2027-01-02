---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: aa67848c7207332425ea33aae113741c429cdbe2fa5a10813653bd58efb03fdc
title: Installing API Catalog CLI
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/exchange/apicat-install-api-catalog-cli.md
canonical_url: https://docs.mulesoft.com/exchange/apicat-install-api-catalog-cli
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 68bc824656312d8ab3e1d7d8ec50a3abe50e21d7e26bb6b3af0b71753ad2cf22
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
---
product: Exchange
---

# Installing API Catalog CLI

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You must install API Catalog CLI before running the commands.

## Before You Begin

- Download and install the latest LTS version of NodeJS and npm (node package manager) on your
  system. See the [NodeJS download page](https://nodejs.org/en/download/).

## Install the CLI:

To install the CLI:

- Run the following command from your terminal:

npm install -g api-catalog-cli@latest

> [!NOTE] The install command might give warning messages about the version of npm because the API
> Catalog CLI installation package is built using npm version 14. You can ignore these messages.

> [!CAUTION] If your installation from npm runs for a long time and does not complete successfully,
> work with your security administrator to ensure that your system allows you to successfully
> install from npm.
