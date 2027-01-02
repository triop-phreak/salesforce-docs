---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4bb7fd59ee34a8c1b20184c6a26ad246266c31e81e975c071b12340a91a5688e
title: Copy Folder
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-folder-operations-copy-folder.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-folder-operations-copy-folder
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 293ed37dca3fe4bb0c6d85b4e4625bf8fa4c938b9dab450be59288844fa83409
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.6"
latest: false
---
---
product: RPA Builder
version: 6.6
---

# Copy Folder

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Copies a source folder to the target directory.

## Properties

- **Common**

  See [Common Properties](https://docs.mulesoft.com/rpa-builder/6.6/common-properties) for a description.

- **Folder Operations Settings**

  - **Copy empty subfolders**

    Determines wether to copy empty subfolders or not.

  - **Copy subfolders**

    Determines wether to copy all subfolders and files inside them or not.

  - **Destination Directory Path**

    Path to the destination directory where to copy the source folder.

  - **Directory Path**

    Path to the directory that contains the folder to copy.

  - **Duplicates file handling**

    Determines the behavior of the workflow when it finds duplicate files during the copy. Available
    options are: **Overwrite files**, **Skip files**, and **Force error**.

  - **Filter files**

    Defines a filter using wildcards to specify which files to copy. By default, it is set to
    (`*.*`), meaning all files.

## Inbound Variables

- **Destination Directory Path**

- **Filter files**

- **Copy subfolders**

- **Copy empty subfolders**

- **Directory Path**

## Outbound Variables

- **Is Copied**

- **Source Directory Path**

- **Destination Directory Path**

## See Also

- [Folder Operations](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-folder-operations)
