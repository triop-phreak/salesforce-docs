---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7b4deeea5e45a41b286fa5166578dd3c75d841ad11c98ad0ae4d5a464e6e68be
title: SFTP Connector 2.6
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/sftp-connector/2.6/index.md
canonical_url: https://docs.mulesoft.com/sftp-connector/2.6/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0fe6c2f16d7b281110dbd00db1543d76966caaa41f12179a5d8fd67a2c034216
description: MuleSoft Documentation Site
products:
  - SFTP Connector
release: "2.6"
latest: false
---
---
product: SFTP Connector
version: 2.6
---

# SFTP Connector 2.6

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for SFTP (SFTP Connector) manages secure file transfers over the Secure File
Transfer Protocol (SFTP). You can read files, list directories, create folders, copy, move, rename,
and delete files on SFTP servers with built-in file locking and matching capabilities. The connector
provides the same operations and behavior as File Connector and FTP Connector for consistent
integration patterns.

## Representation of File Attributes

Mule 4 provides a message structure of a payload and attributes in which the data moves around,
making that payload a file content. The attributes provide an object that contains metadata on the
payload and information such as the file’s name, path, size, and timestamps. For FTP Connector and
SFTP Connector, these attributes are known as _file attributes_.

The Mule message contains the concepts of encoding and MIME type. These describe the format in which
a payload is represented. The file attributes describe a file’s encoding and MIME type.

## Before You Begin

To use this connector, you must be familiar with:

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- Creating a Mule app using Anypoint Studio or Anypoint Code Builder

Before creating an app, you must have access to Anypoint Platform and Anypoint Studio.

## Next Step

After you complete the prerequisites, you are ready to create your own app and configure the
connector using [Anypoint Studio](https://docs.mulesoft.com/sftp-connector/2.6/sftp-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Salesforce Help](https://help.salesforce.com)
