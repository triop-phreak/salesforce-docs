---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1c84fcbb5033c084dfda4f6b28645ac4603c9075ee8ab75cb0db88022d2b69bb
title: SFTP Connector 2.8
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/sftp-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/sftp-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6e5c86687aabdaf2bdeb0d59a9d1d36da61f0e9037c11472b35bd1812f2e07bf
description: MuleSoft Documentation Site
products:
  - SFTP Connector
release: "2.8"
latest: true
---
---
product: SFTP Connector
version: 2.8
is-latest-version: true
---

# SFTP Connector 2.8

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
connector using [Anypoint Studio](https://docs.mulesoft.com/sftp-connector/latest/sftp-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Salesforce Help](https://help.salesforce.com)
