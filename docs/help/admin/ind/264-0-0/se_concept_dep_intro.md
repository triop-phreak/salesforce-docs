---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c51ae2efb974aec07596b4538567bc6caeb84c901d582ce4b28c3a39d011056
title: Deployment Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_concept_dep_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_concept_dep_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b830b4c669f55df6b182c3b5cd1a7a09af0c7d8cdcc593e6f47a6f89ddc1a7fb
description: Use deployment packages to push mobile app customizations to your org's users as a zipped file.
products:
  - Consumer Goods
release: "264"
---
# Deployment Packages

Use deployment packages to push mobile app customizations to your org's users as a zipped file.

Customize the Consumer Goods Cloud mobile app by using Visual Studio Code Based Modeler for Consumer Goods Cloud. Use deployment packages to expedite the deployment of customizations to the app users of your org by uploading your customizations in a zipped deployment file.

A deployment package downloads during each synchronization (including the background sync) of the Consumer Goods Cloud mobile app after you upload the deployment package. However, the deployment package is applied only when the Consumer Goods mobile app starts.

- **[Upload a Deployment Package](https://help.salesforce.com/s/articleView?id=ind.se_upload_deployment_package.htm&release=264.0.0&type=5)**  
    Upload the deployment package containing the mobile app customizations to the sync app and then assign users who can use the deployment package.
- **[Revoke a Deployment Package](https://help.salesforce.com/s/articleView?id=ind.se_task_revoke_dep_pkg.htm&release=264.0.0&type=5)**  
    When you no longer need a customization, revoke a deployment package.
- **[View Deployment Package Installation Details](https://help.salesforce.com/s/articleView?id=ind.se_concept_dep_pkg_installations.htm&release=264.0.0&type=5)**  
    To get the details of a deployment package, view the details of the installations.
- **[Downloading Latest Metadata](https://help.salesforce.com/s/articleView?id=ind.se_download_metadata.htm&release=264.0.0&type=5)**  
    If you haven’t made metadata changes from the Sync Configurator tab, for example field sets or permission sets, force the update.