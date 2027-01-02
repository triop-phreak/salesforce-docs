---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a47337aae17a8bd8052de61fc236a0be3a48cc1a2d11f06c3dc0dc815bf5833f
title: Ground Your Agent with Data Libraries Using Salesforce CLI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-dx/agent-dx-adl.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-adl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fa6615a46cfefa05ba1c1bf9d7ef94f8267ef6eafd8aa855cf846a59055d062
products:
  - Agentforce
---
# Ground Your Agent with Data Libraries Using Salesforce CLI

Agentforce Data Libraries (ADL) connect your Agentforce agents to trusted data sources, which improves the accuracy of their responses. Data libraries ingest unstructured or semi-structured data — web pages, documents, and text fields — and convert it into searchable content that agents can retrieve.

## Salesforce CLI agent adl Commands

Use Salesforce CLI commands to create and manage data libraries so your agents can access current information.

| Command                                           | Description                                                                   |
| ------------------------------------------------- | ----------------------------------------------------------------------------- |
| [`agent adl create`](#agent-adl-create)           | Create a data library.                                                        |
| [`agent adl delete`](#agent-adl-delete)           | Delete a data library.                                                        |
| [`agent adl file add`](#agent-adl-file-add)       | Add files to an existing data library.                                        |
| [`agent adl file delete`](#agent-adl-file-delete) | Delete a file from a data library.                                            |
| [`agent adl file list`](#agent-adl-file-list)     | List files in a data library.                                                 |
| [`agent adl get`](#agent-adl-get)                 | Get details of a data library.                                                |
| [`agent adl list`](#agent-adl-list)               | List data libraries.                                                          |
| [`agent adl status`](#agent-adl-status)           | Get the indexing status of a data library.                                    |
| [`agent adl update`](#agent-adl-update)           | Update a data library.                                                        |
| [`agent adl upload`](#agent-adl-upload)           | Upload a file to a data library that uses Salesforce Files (SFDRIVE) storage. |

## agent adl create

Create a data library in your org. Use `--source-type` to choose where the library gets its content:

- `sfdrive`: Files that you upload. The command sets up the Data Cloud pipeline (DLO, DMO, search index, and retriever) for you.
- `knowledge`: Salesforce Knowledge articles.
- `retriever`: An existing, active custom retriever.

For an `sfdrive` library, add files afterward with [`agent adl upload`](#agent-adl-upload).

```bash
sf agent adl create --target-org myOrg --name "My Docs" --developer-name My_Docs --source-type sfdrive
```

| Flag               | Description                                                                                                       |
| ------------------ | ----------------------------------------------------------------------------------------------------------------- |
| `--target-org`     | Username or alias of the org where you create the library.                                                        |
| `--name`           | Display name of the library, up to 80 characters.                                                                 |
| `--developer-name` | API name of the library, up to 80 characters. Use only letters, digits, and underscores, and start with a letter. |
| `--source-type`    | Type of grounding source: `sfdrive`, `knowledge`, or `retriever`.                                                 |

Other flags depend on the source type. For `knowledge` libraries, use `--primary-index-field1` and `--primary-index-field2` to set the index fields. These can't change after creation. For `retriever` libraries, use `--retriever-id` to specify the active custom retriever.

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_adl_create.html).

## agent adl delete

Permanently delete a data library, along with its files and indexing data. You can't undo this action.

```bash
sf agent adl delete --library-id 1JDSG000007IbWX4A0 --target-org myOrg
```

| Flag           | Description                                                                       |
| -------------- | --------------------------------------------------------------------------------- |
| `--library-id` | ID of the data library to delete. It's an 18-character ID that starts with `1JD`. |
| `--target-org` | Username or alias of the org that contains the library.                           |

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_adl_delete.html).

## agent adl file add

Add files to an `sfdrive` library that's already in the `READY` state. The command starts a re-index of the search index but doesn't create new Data Cloud assets. A library can hold up to 1,000 files, and file names in a batch must be unique. To upload the first file to a new library, use [`agent adl upload`](#agent-adl-upload) instead.

```bash
sf agent adl file add -i 1JDSG000007IbWX4A0 --path ./docs/guide.pdf --path ./docs/faq.txt --target-org myOrg
```

| Flag                 | Description                                                                           |
| -------------------- | ------------------------------------------------------------------------------------- |
| `-i`, `--library-id` | ID of the data library to add files to.                                               |
| `--path`             | Path to a file to add. Repeat the flag to add more than one file, as in this example. |
| `--target-org`       | Username or alias of the org that contains the library.                               |

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_adl_file_add.html).

## agent adl file delete

Permanently remove one file from an `sfdrive` library. The command also rebuilds the search index. To get the file ID, run [`agent adl file list`](#agent-adl-file-list) with `--json`.

```bash
sf agent adl file delete --library-id 1JDSG000007IbWX4A0 --file-id a1B2C3D4E5F6G7H8I9 --target-org myOrg
```

| Flag           | Description                                                       |
| -------------- | ----------------------------------------------------------------- |
| `--library-id` | ID of the data library that contains the file.                    |
| `--file-id`    | Record ID of the file to remove (an `AiGroundingFileRef` record). |
| `--target-org` | Username or alias of the org that contains the library.           |

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_adl_file_delete.html).

## agent adl file list

List the files in an `sfdrive` library, including each file's name, size, and creation date. Use this command to confirm what's in a library or to check which files finished indexing.

```bash
sf agent adl file list --library-id 1JDSG000007IbWX4A0 --target-org myOrg --json
```

| Flag           | Description                                             |
| -------------- | ------------------------------------------------------- |
| `--library-id` | ID of the data library.                                 |
| `--target-org` | Username or alias of the org that contains the library. |
| `--json`       | Return the output as JSON.                              |

To narrow the results, use `--status` to filter by indexing status, such as `indexed` or `index_failed`. For large libraries, page through results with `--page-size` (1–200, default 50) and `--offset`.

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_adl_file_list.html).

## agent adl get

Get the details of a single data library, including its grounding source configuration, status, and retriever ID. Use the retriever ID when you connect the library to an agent.

```bash
sf agent adl get --library-id 1JDSG000007IbWX4A0 --target-org myOrg
```

| Flag           | Description                                             |
| -------------- | ------------------------------------------------------- |
| `--library-id` | ID of the data library.                                 |
| `--target-org` | Username or alias of the org that contains the library. |

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_adl_get.html).

## agent adl list

List all the data libraries in an org, including each library's source type, status, and ID. Use this command to find the library ID that other `agent adl` commands require.

```bash
sf agent adl list --target-org myOrg --json
```

| Flag           | Description                                          |
| -------------- | ---------------------------------------------------- |
| `--target-org` | Username or alias of the org to list libraries from. |
| `--json`       | Return the output as JSON.                           |

To show only one kind of library, use `--source-type` with `sfdrive`, `knowledge`, or `retriever`.

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_adl_list.html).

## agent adl status

Check how far a library is through indexing. The output reports the status of each stage in the pipeline (data stream, data lake object, data model object, search index, and retriever) and any errors. Run this command after you upload files to know when the library is ready for your agent.

```bash
sf agent adl status --library-id 1JDSG000007IbWX4A0 --target-org myOrg
```

| Flag           | Description                                             |
| -------------- | ------------------------------------------------------- |
| `--library-id` | ID of the data library.                                 |
| `--target-org` | Username or alias of the org that contains the library. |

To include the IDs and names of the Data Cloud assets at each stage, add `--include-artifacts`. This option is slower because it runs extra queries.

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_adl_status.html).

## agent adl update

Change the settings of an existing library, such as its name, description, or retriever. Some changes to `knowledge` libraries, such as changing the content fields, trigger re-indexing.

This example changes the content fields on a Knowledge library:

```bash
sf agent adl update --library-id 1JDSG000007IbWX4A0 --content-fields "Answer__c,Summary__c" --target-org myOrg
```

| Flag               | Description                                                        |
| ------------------ | ------------------------------------------------------------------ |
| `--library-id`     | ID of the data library to update.                                  |
| `--content-fields` | Comma-separated list of fields to index for a `knowledge` library. |
| `--target-org`     | Username or alias of the org that contains the library.            |

Other flags let you change the library's `--name` (up to 80 characters) and `--description` (up to 255 characters). For `knowledge` libraries, use `--restrict-to-public-articles` to limit the library to public articles. For `retriever` libraries, use `--retriever-id` to switch to a different active custom retriever.

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_adl_update.html).

## agent adl upload

Upload a file to an `sfdrive` library. The first upload starts the full Data Cloud provisioning pipeline, which creates the DLO, DMO, search index, and retriever. To add files after the library is provisioned, use [`agent adl file add`](#agent-adl-file-add).

This command works only with `sfdrive` libraries. `knowledge` libraries index automatically, and `retriever` libraries don't need an upload.

```bash
sf agent adl upload --library-id 1JDSG000007IbWX4A0 --file ./docs/guide.pdf --target-org myOrg --wait 10
```

| Flag           | Description                                                                                                                                                               |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--library-id` | ID of the data library to upload to.                                                                                                                                      |
| `--file`       | Local path of the file to upload.                                                                                                                                         |
| `--target-org` | Username or alias of the org that contains the library.                                                                                                                   |
| `--wait`       | Minutes to wait for indexing to finish. Without this flag, the command returns as soon as indexing starts. Use [`agent adl status`](#agent-adl-status) to track progress. |

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_adl_upload.html).

## See Also

- [Manage Data Libraries with ADL API](https://developer.salesforce.com/docs/ai/agentforce/adl/adl.md)
- [_Salesforce CLI Command Reference_: agent Commands](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent.html)
