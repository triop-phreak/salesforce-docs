---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 518da316cba4ed9ad6881999855f49a011d329c587efa579f1c957488a8d50c4
title: Slow Deployments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/using/meta-deployment-service-upgrade.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-deployment-service-upgrade.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec1edb849860b06f8a8fc76e9dcaeb2cae8e710a75fcb1e61bdc1e7a10e8741f
products:
  - Salesforce Platform
---

# Slow Deployments

If a file-based Metadata API deployment occurs during server downtime, such as a Salesforce service upgrade, the deployment can take longer than expected. This behavior happens because both component deployment and validation are retried from the beginning after the service is restored. However, if Apex tests were part of the deployment, only tests that weren’t run before the downtime are run.

This behavior affects file-based deployment and retrieval, change sets, some package installs and upgrades, second-generation managed package creation, and deploys and retrieves started from the Salesforce CLI or the Salesforce VS Code extensions. It doesn’t affect CRUD-based metadata operations.

If your instance is due for a planned service upgrade, avoid running deployments during the service upgrade. To check whether your Salesforce instance is due for an upgrade, check Salesforce Trust. Salesforce performs major service upgrades three times per year and other maintenance updates throughout the year.
