---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1160aada023f123ff8a4a88036fd0b1ae79931a12265b033a531e246a558b6df
title: Create Developer Hub and Namespace Orgs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-byoc-ccaas/guides/namespace.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/namespace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49edae990efc25b3f08e912051e9da0d1625b2e1f865414a41175ef7069242d4
products:
  - Digital Engagement
---
# Create Developer Hub and Namespace Orgs

Link a Developer Hub org to a namespace org to use the Salesforce Developer Experience to develop a second-generation package.

## Create an Org with Dev Hub Features Enabled

Use this Dev Hub org to manage scratch orgs and build managed packages for distribution.

1. Create a Developer Edition org.
2. Turn on Dev Hub features. From Setup, enter `Dev Hub` in the Quick Find box and select **Dev Hub**. Then, click **Enable**. After you enable Dev Hub, you can’t disable it.
3. Select **Unlocked Packages and Second-Generation Managed Packages**.

## Create a Namespace Org

Create a separate org just to manage the namespace. If you’re creating a managed package for distribution, a namespace is required.

1. Create a Developer Edition org.
2. [Create a namespace](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/namespaces_creating.htm).
3. In the Dev Hub org, use Namespace Registry to register the namespace that you created. See [Link a Namespace to a Dev Hub Org](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_reg_namespace.htm) for more information.
4. In the [`sfdx-project.json` file](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_ws_config.htm), use the namespace attribute to specify your namespace.
