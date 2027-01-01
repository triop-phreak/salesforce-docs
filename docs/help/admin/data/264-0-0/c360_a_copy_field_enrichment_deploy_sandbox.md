---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 198dda90e52a5a10b2a8bb7032bc246a734e9fbb26b9562af07ca2142b2d07ef
title: Build and Deploy Copy Field Enrichments from a Data 360 Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_copy_field_enrichment_deploy_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_copy_field_enrichment_deploy_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2baeae103886aea88e6f2221b85325419a60e1edeff1c59a1b6a5d4ecfd6e00b
description: Use Data Kits and Change Sets to package and deploy tested copy field enrichments from your Data 360 sandbox to a production environment.
products:
  - Data 360
release: "264"
---
# Build and Deploy Copy Field Enrichments from a Data 360 Sandbox

Use Data Kits and Change Sets to package and deploy tested copy field enrichments from your Data 360 sandbox to a production environment.

To create, test, and deploy copy field enrichments in a Data 360, use these steps.

1. In a sandbox org, [create a copy field enrichment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_copy_field_enrichment.htm&type=5&language=en_US).
2. Test the copy field enrichment in the sandbox.
3. To package the enrichments, create a [DevOps data kit](https://help.salesforce.com/s/articleView?id=data.c360_a_data_package_kits.htm&type=5&language=en_US) and complete these steps.
4. 1. Follow the first two steps in [Deploy Data 360 Changes Across Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_deploy.htm&type=5&language=en_US).
    2. On the Data Kit Contents page of your data kit, go to the Copy Field Enrichments section, and click **Add**. Then, select the copy field enrichments that you want to deploy.
    3. Link the data kit to an outbound change set by following step three of [Deploy Data 360 Changes Across Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_deploy.htm&type=5&language=en_US).
    4. In substep 5 of step 3 of [Deploy Data 360 Changes Across Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_deploy.htm&type=5&language=en_US), add all of the copy field enrichment’s dependent components to the change set.
    5. Follow step 4 of [Deploy Data 360 Changes Across Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_deploy.htm&type=5&language=en_US) to complete the deployment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Standard data kits aren't currently supported.

After you deploy the [inbound change set](https://help.salesforce.com/s/articleView?id=platform.changesets_about_inbound.htm&type=5&language=en_US) to a production org, you can find the copy field enrichment in [Object Manager](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&type=5&language=en_US) under the supported object’s list of Data Cloud Copy Field Enrichments.

**Deployment Considerations**

When deploying copy field enrichments and related metadata, consider these details.

- If you deploy a copy field enrichment to a target org that already has an enrichment with the same definition, the deployment succeeds, but no changes are made.
- To deploy a data model object (DMO), your data kit must include either a data lake object (DLO) mapping or an associated data stream. To merge back relationships between DMOs or calculated insight objects (CIOs), ensure that the DMOs or CIOs meet this requirement, and that you add the Field Source Target Relationship to the outbound change set.
- Data 360 dependencies: you must manually add data streams or any relevant DLOs. If a CIO is required for the copy field enrichment, ensure that its dependencies (for example, DMO) are included.
- CRM dependencies: When adding items to a Change Set, custom CRM fields are automatically discovered. If needed, you must manually add custom CRM objects to the Change Set.
- Copy fields are always deployed in an inactive (draft) state. You must manually activate the copy field enrichments after deploying them.

**Limitations**

These actions are not supported for copy field enrichments.

- Deploying an updated copy field enrichment is not supported.
- Undeploy is not supported.