---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ab2850075c0eaf6a02a18a38bf248f9381e42157acc1807c8266fc1c68b17c6
title: Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_deployment.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1dbdb9de525fdaf2dd06e4077ccc2d8bdcabf8f84b38ee1cc905c7ab173dab80
description: Whether you’re an admin using point-and-click tools or a developer writing code, these enhancements help you deploy your changes to a target org.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Deployment

Whether you’re an admin using point-and-click tools or a developer writing code, these enhancements help you deploy your changes to a target org. 

- **[Accelerate DX Inspector Data Deployment with SOQL](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_deployment_with_soql.htm&release=260&type=5)**  
    Speed up your deployment process from DX Inspector by using SELECT queries to define the records that you want to deploy. Enter Salesforce Object Query Language (SOQL) queries to fetch specific records and fields from your source org. This feature is a faster alternative to filters, enabling you to fetch data based on complex criteria instantly.
- **[Streamline Metadata and Data Deployment with DX Inspector (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_dx_inspcector_deploy_metadata_and_data.htm&release=260&type=5)**  
    Maintain data integrity by moving specific metadata and configuration data changes from your current Salesforce org to a target org in a single orchestration from DX Inspector. This feature scans your org to identify metadata and data dependencies, preventing deployment failures caused by missing dependencies. This feature, which is now generally available, includes some changes since the last release.