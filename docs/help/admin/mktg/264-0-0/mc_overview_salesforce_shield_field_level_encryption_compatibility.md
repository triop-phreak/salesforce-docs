---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f19492de64aa1128343f0ac684fea464cb81ab3b38b081a2c1fad807af47f57
title: Salesforce Shield and Field-Level Encryption Compatibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_salesforce_shield_field_level_encryption_compatibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_salesforce_shield_field_level_encryption_compatibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48812736e584e95c23c03404373864af49a4a11a2bc6a6a9be33a05c455f6322
description: Ensure that your field-level encrypted data in Marketing Cloud Engagement is compatible with Salesforce Shield, Sales Cloud, and Service Cloud.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Salesforce Shield and Field-Level Encryption Compatibility

Ensure that your field-level encrypted data in Marketing Cloud Engagement is compatible with Salesforce Shield, Sales Cloud, and Service Cloud.

Field-Level Encryption encrypts data at rest and supports Platform Encryption users. Marketing Cloud Engagement can import data automatically from Sales Cloud and Service Cloud using a connector. This process decrypts the data from Sales Cloud and Service Cloud and transmits it to Marketing Cloud Engagement over a secure communication channel.

Use one of these methods to securely transfer and encrypt Sales Cloud and Service Cloud data into Marketing Cloud Engagement.

## Synchronized Data Sources

Synchronized Data Sources supports Platform Encryption. This feature synchronizes data from your Salesforce org at specified time intervals, including data schema and relationships previously established in your Salesforce CRM account. Marketing Cloud Engagement encrypts fields identified as encrypted using Platform Encryption. An enabled user views encrypted data in Sales Cloud or Service Cloud. They can also select fields for synchronization in Marketing Cloud Engagement, which imports and stores this data in Synchronized Data Extensions. Marketing Cloud Engagement re-encrypts this data using a symmetric key.

## Reports and Campaign Sends

Reports and Campaign Sends support Platform Encryption. After you install the Marketing Cloud Engagement Connector, you can send to Reports and Campaigns directly from your Sales Cloud account. A Marketing Cloud Engagement account that uses Field-Level Encryption encrypts data identified as encrypted from Sales Cloud or Service Cloud.

## Journey Builder Events

Journey Builder Events don't support Platform Encryption. Marketing Cloud Engagement doesn't re-encrypt data imported via events. Journey Builder lets you create an entry event to power a journey based on Sales Cloud and Service Cloud data. Journey Builder then creates associated data extensions as it creates the entry events. Marketing Cloud Engagement doesn't encrypt data taken from Sales Cloud and Service Cloud as part of these entry events. You can use Journey Builder with Field-Level Encryption and implement Synchronized Data Extensions instead of data imports to maintain encryption.

## Automation Studio Imports

Automation Studio imports don't support Platform Encryption. With Automation Studio, you can create an import activity that imports data from Sales Cloud and Service Cloud into Marketing Cloud Engagement. This data isn't encrypted during the import process. You can synchronize encrypted Salesforce Objects data using Synchronized Data Extensions.