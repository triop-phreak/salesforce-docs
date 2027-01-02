---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52358f2ee3003944b4f41d5d3942f8eb33427992e091b2fc5a3ecacc4229fb6a
title: load
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-statement-load.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-load.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec08428ace82987e6d33aad3a2dd83a71e41126407595c2c4d1187f31b8e6653
products:
  - CRM Analytics
---

# load

Loads a dataset. All SAQL queries start with a `load` statement.

## Syntax

```nolang
result = load dataset;
```

If you’re working in Dashboard JSON, _dataset_ must be the dataset name from the UI. Use of the dataset name (also called an alias) means the app can substitute it with the correct version of the dataset.

If you’re working in the Analytics REST API, _dataset_ must be the containerId/versionId.

## Usage

After being loaded, the data is not grouped. The columns are the columns of the loaded dataset.

## Example

Load the Accounts dataset to the stream 'b'.

`b = load "Accounts";`
