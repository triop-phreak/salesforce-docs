---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff078946bb845d2401aac90a42f487b17b3ebd02e651f3bdf28a1772fbd79058
title: data create file
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/data/cli_reference_data_create_file.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_data_create_file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75d6792f4604b041b3cc33bf72a90d7e7c1e5b6d978bd8f1838a755fe31ab38c
products:
  - Salesforce Platform
---


# data create file

Upload a local file to an org.

## Description for data create file

This command always creates a new file in the org; you can't update an existing file. After a successful upload, the command displays the ID of the new ContentDocument record which represents the uploaded file.

By default, the uploaded file isn't attached to a record; in the Salesforce UI the file shows up in the Files tab. You can optionally attach the file to an existing record, such as an account, as long as you know its record ID.

You can also give the file a new name after it's been uploaded; by default its name in the org is the same as the local file name.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--file` | `-f` | **Type:** Value<br>**Required**<br><br>Path of file to upload. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--parent-id` | `-i` | **Type:** Value<br><br>ID of the record to attach the file to. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--title` | `-t` | **Type:** Value<br><br>New title given to the file (ContentDocument) after it's uploaded. |

## Examples for data create file

Upload the local file "resources/astro.png" to your default org:

```shell
sf data create file --file resources/astro.png
```

Give the file a different filename after it's uploaded to the org with alias "my-scratch":

```shell
sf data create file --file resources/astro.png --title AstroOnABoat.png --target-org my-scratch
```

Attach the file to a record in the org:

```shell
sf data create file --file path/to/astro.png --parent-id a03fakeLoJWPIA3
```

