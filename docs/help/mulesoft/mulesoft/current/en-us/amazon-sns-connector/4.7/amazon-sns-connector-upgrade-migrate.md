---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e48330caa505b22ed0c280a58625168b3735fb5ad11702564e1560f571cd2e9f
title: Upgrading and Migrating Amazon SNS Connector to Version 4.7
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-sns-connector/4.7/amazon-sns-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/amazon-sns-connector/4.7/amazon-sns-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 91df675ffee005460acd2211b9673fd204fb28acd32b5626526d435246ee8b7a
description: MuleSoft Documentation Site
products:
  - Amazon SNS Connector
release: "4.7"
latest: false
---
---
product: Amazon SNS Connector
version: 4.7
---

# Upgrading and Migrating Amazon SNS Connector to Version 4.7

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><div><div><p>4.6.x</p></div></div></td><td><div><div><p>4.7.x</p></div></div></td></tr></tbody></table>

## Changes

### 4.7

- Added support for FIFO topics, which provide strict message ordering and message deduplication
  with Amazon SQS FIFO queues.

### 4.6

- Added a new notification option. Use the **Phone number** parameter to send a text message to a
  specified phone number. This option is offered in addition to **Target Arn** and **Topic Arn**,
  which are the existing notification options.

### 4.5

- Added the ability to configure TLS and custom SNS and STS endpoints.

- Upgraded `aws-java-sdk` from 1.11.611 to 1.11.969.

- Upgraded `aws-connector-commons` from 2.0.0 to 2.3.0.

## Requirements

Ensure your system meets the following requirements before you perform the upgrade:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon Java SDK for RDS</p></td><td><p>v1.11.969</p></td></tr><tr><td><p>Java</p></td><td><p>1.8.0_x</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.1 and later</p></td></tr></tbody></table>

See the
[Amazon SNS Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/amazon-sns-connector-release-notes-mule-4)
for updated compatibility information for patch updates.

## Upgrade Prerequisites

Before you perform the upgrade, create a backup of your files, data, and configuration in case you
need to restore to the previous version.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
