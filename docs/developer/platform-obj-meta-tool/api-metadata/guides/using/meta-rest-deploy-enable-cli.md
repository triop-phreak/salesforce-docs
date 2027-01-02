---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0149b277115b0bdca8da42febe8eb3edfdc0b1ae343e75e599449828faa39d8e
title: Deploy Metadata with REST API in Salesforce CLI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/using/meta-rest-deploy-enable-cli.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-rest-deploy-enable-cli.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 686948bf01453ab79c81c89bd9812dfe0d9948e900476301a90dcae4bd4ef658
products:
  - Salesforce Platform
---

# Deploy Metadata with REST API in Salesforce CLI

By default, the Salesforce CLI `project deploy start` command uses the Metadata SOAP API to deploy source to your org. You can use the Metadata REST API instead by setting a CLI configuration value or environment variable. Compared with SOAP API, REST API offers faster deployment.

| User Permissions Needed                        |                                                                             |
| ---------------------------------------------- | --------------------------------------------------------------------------- |
| To work with Metadata API from Salesforce CLI: | Modify Metadata Through Metadata API Functions<br/> Or<br/> Modify All Data |

Use the `org-metadata-rest-deploy` Salesforce CLI runtime configuration variable or `SF_ORG_METADATA_REST_DEPLOY` environment variable to set REST API as the default. For more information, see the _Salesforce DX Setup Guide_.

This example uses the configuration value to set the default for your current project:



```nolang
sf config set org-metadata-rest-deploy true
```

To set the default globally for all your projects, use the `--global` flag:



```nolang
sf config set org-metadata-rest-deploy true --global
```

**note:** Only commands that deploy source, such as **project deploy start**, support REST API. Commands that retrieve source, such as **project retrieve start**, always use SOAP API.

Here are the deploy limits. Limits can change without notice.

| Feature                                                             | Limit                |
| ------------------------------------------------------------------- | -------------------- |
| Maximum compressed .zip folder size^1 (SOAP API)               | Approximately 39 MB  |
| Maximum uncompressed folder size^2 (SOAP API)                  | Approximately 600 MB |
| Maximum number of files in AppExchange packages (REST and SOAP API) | 35,000               |
| Maximum number of files in packages (REST and SOAP API)             | 10,000               |

^1 Metadata API base-64 encodes components after they’re compressed. The resulting .zip file can't exceed 50 MB. Base-64 encoding increases the size of the payload by approximately 22%, so your compressed payload can't exceed approximately 39 MB before encoding.

^2 When deploying an unzipped project, all files in the project are compressed first. The maximum size of uncompressed components in an uncompressed project is 600 MB or less, depending on the files’ compression ratio. If the files have a high compression ratio, you can migrate a total of approximately 600 MB because the compressed size would be under 39 MB. However, if the components can't be compressed much, like binary static resources, you can migrate less than 600 MB.
