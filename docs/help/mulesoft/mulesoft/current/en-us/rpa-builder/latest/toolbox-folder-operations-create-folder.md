---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a71fbfb2aaef30c103a314cc09d72826d886e0b355d31e63bfcac1d5097366f3
title: Create Folder
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-folder-operations-create-folder.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-folder-operations-create-folder
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 96c4c14ce85e45e25b65c2b4c730b1a190e4790ac1d90cb323b15e97c35dad68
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

# Create Folder

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use this action step to create an empty folder in the specified directory path.

## Properties

- **Common**

  See [Common Properties](https://docs.mulesoft.com/rpa-builder/latest/common-properties) for a description.

- **Folder Operations Settings**

  - **Directory Path**

    Path to the directory where to create the folder.

  - **Force error if folder exists**

    Causes the workflow to enter an error state and stop its execution if the folder exists.

## Inbound Variables

- **Force error if folder exists**

- **Directory Path**

## Outbound Variables

- **Directory Path**

- **IsCreated**

## See Also

- [Folder Operations](https://docs.mulesoft.com/rpa-builder/latest/toolbox-folder-operations)
