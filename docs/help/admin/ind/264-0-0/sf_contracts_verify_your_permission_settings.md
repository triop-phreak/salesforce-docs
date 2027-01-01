---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99ebdd7c1b39f78318cae6e6bbb5f5615da0e73de040a359a31cb0df38f21ea9
title: Verify Permissions for Salesforce Contracts Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_verify_your_permission_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_verify_your_permission_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f4ca82697ff5cedb64e8faf53e2000067eb96f29968cd06b7f1243fb706ef4f
description: When you turn on CRM Analytics for your org, a default Analytics Integration User is created. This user accesses the data within Salesforce when the recipe is used to bring data in as datasets to CRM Analytics.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Verify Permissions for Salesforce Contracts Analytics

When you turn on CRM Analytics for your org, a default Analytics Integration User is created. This user accesses the data within Salesforce when the recipe is used to bring data in as datasets to CRM Analytics.

It's important that this user has the proper level of permissions to read the data that you're trying to pull from the org to CRM Analytics. For example, the integration user must have read access to all the objects from which to pull data. This user also needs read access to the fields within those objects. If you have trouble creating your app or can’t view data, modify either object or field permissions.