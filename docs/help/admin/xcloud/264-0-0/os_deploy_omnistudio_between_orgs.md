---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3216b5cd709c37c87b9b8620c28abebcd6dc4b897d1c82831a38a3823af446f
title: Deployment of Omnistudio Components Between Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_deploy_omnistudio_between_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_omnistudio_between_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5efcd412603d5ec0f6089adbdc35ca1058cb4107b240f621a56f1a25b8c6a3a
description: For your projects that use Omnistudio tools, and when you’re on Omnistudio standard runtime with standard objects, use Salesforce CLI to move the components and metadata from one org to another org.
products:
  - Omnistudio
release: "264"
---
# Deployment of Omnistudio Components Between Orgs

For your projects that use Omnistudio tools, and when you’re on Omnistudio standard runtime with standard objects, use Salesforce CLI to move the components and metadata from one org to another org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note If your org is on the standard runtime, Salesforce recommends that you turn on Clean Metadata Deployment. Clean Metadata Deployment lets you deploy Omnistudio components with the same tools and workflows you use for standard Salesforce metadata, including Salesforce CLI, change sets, and packaging. See [Clean Metadata Deployment for Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_clean_metadata_deployment.htm&type=5&language=en_US).

To learn more about how to install and configure Salesforce CLI, see [Salesforce CLI Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.252.0.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro.htm).

Use DevOps methods to create solutions with Omnistudio in a dev org. Then deploy those Omnistudio components to a test or integration org for testing purposes. Finally, deploy those components to your production org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

Deployment of components between orgs and migration from Omnistudio for Managed Packages to Omnistudio are different processes. See [Deploying Omnistudio Components Between Orgs or Migrating to Omnistudio Standard](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_or_migrate.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

To deploy versioned Data Mappers, use Salesforce CLI. Build Tool doesn’t support Data Mapper versioning in orgs that have Omnistudio metadata enabled.

If you're using Omnistudio for Managed Packages, you must use different deployment tools. See [Deploy Omnistudio for Managed Packages Components Between Orgs](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy.htm&type=5&language=en_US).

- **[Tool Considerations for Deploying Omnistudio Components](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_recommended_tool.htm&release=264.0.0&type=5)**  
    Select the tool for deploying components based on what you’re deploying, the data model used in the source and target orgs, and the Omnistudio runtime used in the source and target orgs. The source and target orgs can be sandboxes, development orgs, or production orgs.
- **[Clean Metadata Deployment for Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_clean_metadata_deployment.htm&release=264.0.0&type=5)**  
    Clean Metadata Deployment modernizes how you deploy Omnistudio components. When you turn it on, Omnistudio components behave like standard Salesforce metadata, so you deploy them with Salesforce CLI, DevOps Center, change sets, and packaging, alongside Lightning web components, flows, and Apex classes in a single pipeline.