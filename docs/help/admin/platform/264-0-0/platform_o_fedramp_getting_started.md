---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c44f1e06d07e8229a26938ce20de58524257c43314194be0550cf1119ad8b867
title: Getting Started with FedRAMP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_fedramp_getting_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_fedramp_getting_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5b02e97aa376f55cfb9d0accbc4d746306c85527314c540d0a1275ef15d6d6e
description: Before getting started, it is important to understand what is available in FedRAMP due to regulation limitations. FedRAMP limitations apply to all available Own applications.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Getting Started with FedRAMP

Before getting started, it is important to understand what is available in FedRAMP due to regulation limitations. FedRAMP limitations apply to all available Own applications.

## Own's FedRAMP Environment

Own’s FedRAMP environment meets or exceeds the requirements listed for FAL2 under Federation Assurance Levels, ensuring federal data remains secure at all times.

## Limited Features and Applications

The following features and applications are limited:

- Authentication Methods: Single sign-on is the only authentication method available for login.

The following features and applications are unavailable:

- BYOS / BYOK / BYO-KMS
- ICE/Blockchain Verify
- Discover
- High Frequency Backup

- **[Migrating FedRAMP to the Own Data Platform](https://help.salesforce.com/s/articleView?id=platform.platform_o_fedramp_migrating.htm&release=264.0.0&type=5)**  
    Own has launched a Data Platform to empower users to own their data. Accounts using single sign-on to access the current Own application must reconfigure their identity providers to access the Own Data Platform. Migrated users immediately benefit from the improved security experience provided by the platform.
- **[Secure Configuration Guide for Own Government Cloud](https://help.salesforce.com/s/articleView?id=platform.platform_o_fedramp_secure_configuration_guide.htm&release=264.0.0&type=5)**  
    This guide helps public sector customers meet the new Secure Configuration Guide (SCG) requirements introduced by the Federal Risk and Authorization Management Program (FedRAMP). By securely configuring their instance of the Own Government Cloud platform, public sector customers can help make sure they're protected against evolving threats.