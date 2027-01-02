---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 769ca3202013257ee24ba48e7a9c1cebea8647b59ad4ad69e2e5e000e7c87284
title: Copy Folder
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-folder-operations-copy-folder.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-folder-operations-copy-folder
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dbf3d89f5f5a16218ef6ed10432b448ca6bb464c29200391dc3adc0f890821be
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Copy Folder

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Copies a source folder to the target directory.

## Properties

- **Common**

  See [Common Properties](https://docs.mulesoft.com/rpa-builder/latest/common-properties) for a description.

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

- [Folder Operations](https://docs.mulesoft.com/rpa-builder/latest/toolbox-folder-operations)
