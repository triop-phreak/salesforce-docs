---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84abea40cd441463d22e263774d755517a2b03a906c6020647493a89069a6a82
title: Build and Deploy Related List Enrichments from a Data Cloud Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_rl_enrich_deploy_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_rl_enrich_deploy_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df993e0fa39cba5e6c6b4ec8fe715ea7f66795321fc1c07f0779ff392e78e7e1
description: In a Data Cloud sandbox, build new related list enrichments or modify the existing ones that are automatically generated. After you finish testing your enrichments, package them in a data kit and deploy it to production using change sets.
products:
  - Data 360
release: "264"
---
# Build and Deploy Related List Enrichments from a Data Cloud Sandbox

In a Data Cloud sandbox, build new related list enrichments or modify the existing ones that are automatically generated. After you finish testing your enrichments, package them in a data kit and deploy it to production using change sets.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Using related list enrichments in a sandbox and deploying them applies only to related list enrichments that are based on identity resolution.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Follow these steps to build, test, and deploy related list enrichments in a Data Cloud sandbox.

1. In a sandbox org, [create a related list enrichment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_related_list_enrichment.htm&release=264.0.0&type=5 "Add information from Data Cloud DMOs to record pages in your org, so you can show information and interactions from multiple systems, orgs, or business units in a related list.") or modify an existing one.
2. Test your related list enrichment in your sandbox.
3. After you finish testing, create a [DevOps data kit](https://help.salesforce.com/s/articleView?id=data.c360_a_data_package_kits.htm&release=264.0.0&type=5 "Use a data kit in Data 360 to streamline package creation and installation. You can manage all packageable Data 360 features in the data kit. You can create data stream bundles and also include data model customization and relationships.") to package your enrichment. Standard data kits aren't supported yet. The general process is described in [Deploy Data Cloud Changes from a Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_deploy.htm&release=264.0.0&type=5 "You can make Data 360 changes in a sandbox and then deploy them to a production org or another sandbox org. Additionally, you can deploy changes from one production org to another production by using a sandbox. Use a DevOps data kit and a change set to deploy the changes to a production org."), but for packaging related list enrichments, you have to additionally complete the following steps.
    1. In the Data Kit Contents page of your new data kit, scroll to the Related List Enrichments section and click **Add**. Then, select the related list enrichment you want to deploy.
    2. After you link the data kit to an outbound change set, remember to add all of the related list enrichment’s dependent components to the change set as well. You'll also need to deploy page layout updates as part of a second change set.

After you deploy your [inbound change set](https://help.salesforce.com/s/articleView?id=platform.changesets_about_inbound.htm&type=5&language=en_US) to your production org, you can find your related list enrichment in [Object Manager](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&type=5&language=en_US) under your supported object’s list of Data Cloud Related List Enrichments.

**Deployment Considerations**

- Deployment of a related list enrichment can fail if the enrichment already exists in the target org and not all components match. The system validates the following related list enrichment components in the source and target orgs to make sure that they match.
    - Source and child Data model objects (DMO)
    - DMO relationships
    - Unified Individual or Account
    - Parent object
    - Child relationship name
- If you deploy a related list enrichment to a target org that already has an enrichment with the exact same definition, the deployment will succeed, but no changes will be made to the org.

**Deployment Considerations**

In order to deploy a DMO, your data kit must include either a Data lake object (DLO) mapping or an associated data stream. To mergeback relationships between 2 DMOs, ensure that both DMOs meet this requirement, and ensure the Field Source Target Relationship is added to the outbound change set.

**Limitations**

- Deploying an updated related list enrichment is not supported.
- Undeploy is not supported yet.
- Connect REST API-based deployment is not supported yet.