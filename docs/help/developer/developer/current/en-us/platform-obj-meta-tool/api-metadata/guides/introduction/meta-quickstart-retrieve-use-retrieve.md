---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54391384ba398f607b6a20211e571bf2b9597cad78ffedd64db793167df0f87a
title: "Step 3: Retrieve Components with Metadata API"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-quickstart-retrieve-use-retrieve.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-quickstart-retrieve-use-retrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8262b94bc4918d6ca5b8bb5f4afc274c0413bf36b87c6259d615e719352cac2c
products:
  - Salesforce Platform
---

# Step 3: Retrieve Components with Metadata API

With Salesforce CLI, retrieve a file representation of the specified components in your package.xml manifest.

You can use one of two commands to retrieve metadata components.

## Option 1: Source Format Retrieval with Source Tracking (Developer-Focused)

To retrieve the components specified in your package.xml manifest, issue a retrieve call using a Salesforce CLI command. On the command line, run this call with the appropriate file path:

`sf project retrieve start --manifest path/to/package.xml`

Metadata `retrieve()` is an asynchronous, file-based command. You can issue multiple retrieve or deploy requests that run on their own when resources are available.

With this command, you send a request to retrieve all custom objects as specified in your package.xml manifest. Your requests are queued until our systems are ready to process your retrieve call. After your request is dequeued, your retrieve call is run. The client checks the status of the retrieve and notifies you when the call is complete. The call returns a file representation of the chosen components. When you use Salesforce CLI to issue a retrieve call, all these processes are automated.

The `project retrieve start` command allows for source tracking. Source tracking includes information about which revision you’re working on and when the last changes were made, which makes source commands more developer-friendly. To use source tracking, ensure that it’s enabled in your org.

## Option 2: MDAPI Format Retrieval without Source Tracking (Admin-Focused)

Alternatively, run this command in your terminal:

`sf project retrieve start --manifest path/to/package.xml --target-metadata-dir path/to/retrieve/dir`

This command retrieves components in mdapi format rather than source format, and doesn’t allow for source tracking. In practice, admins use mdapi commands more often because the commands don’t include source tracking.

**See Also**

- [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.html)
- [source Commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_force_source.htm#cli_reference_force_source)
- [Source Tracking](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_source_tracking.htm)
- [mdapi Commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_force_mdapi.htm#cli_reference_force_mdapi)
