---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca61f6b243a0f931a6e350b255a56dc8f51b1f54080198ddd94c3bb9d09c465f
title: Debug Errors When Deploying or Retrieving Source
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-trouble-temp-mdapi-dir.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-trouble-temp-mdapi-dir.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c86876b7f25128c5949a1f5f45c0e4632d9b14b3d80a89b47e4b88a33cc25921
products:
  - Salesforce Platform
---

# Debug Errors When Deploying or Retrieving Source

When you run `project deploy start` or `project retrieve start`, Salesforce CLI creates a temporary directory with all the metadata files, and then deletes the directory upon successful completion of the command. If you run into errors when executing either command, retaining these files can be useful for debugging purposes.

Sometimes you want to inspect the retained files even if you don’t run into an explicit error. Let’s say, for example, that your deployment completes successfully, but when you check your org, the deployed components look different from what you expect. You can inspect the metadata files before Salesforce sent them to the org and possibly find the problem. Similarly, if a retrieve completes successfully, but the source files in your package directory aren’t what you expect, or something is missing, you can inspect the metadata format files that were initially retrieved from the org, but before they were converted to source format.

## How To Retain Temporary Metadata Files

To retain all the metadata files in a directory when you run the `project deploy start` and `project retrieve start` commands, set the SF_MDAPI_TEMP_DIR environment variable to the directory path.

This example, run from a DX project directory, shows how to set the environment variable for a single retrieve.

```nolang
SF_MDAPI_TEMP_DIR=mdapiout sf project retrieve start
```

When the command completes, the retained files are in a subdirectory of the `mdapiout` directory. The subdirectory’s name consists of the timestamp when you ran the command, and either the suffix `_retrieve` or `_deploy`, depending on whether the command was a retrieve or a deploy.

The format and location of the retained files depends on whether you ran a retrieve or a deploy:

- For retrieves, the retained files are in both formats and in their own directories (`metadata` and `source`). The `metadata` directory includes the downloaded metadata `.ZIP` file, the unzipped metadata format files, and the `package.xml` file. The `source` directory contains the converted files in source format.
- For deploys, the retained files are only in metadata format in the `metadata` directory, along with the `package.xml` file. There are no source-format files because they’re already in your package directory.

Here’s what the `mdapiout` directory looks like after running `project retrieve start` with SF_MDAPI_TEMP_DIR set.

![Directory structure of the temporary mdapiout directory that contains metadata from a retrieve. ](https://developer.salesforce.com/media/sfdx-setup/sfdx_setup_mdapi_out.png)
