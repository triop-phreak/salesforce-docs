---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b36216d338cde4447424853f604dad08abcb6f0f27c522d9b0cb66ea4fcf00fc
title: Data 360 in a Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04f1deba7ccdeeb621b7536bd25ffd839df431f4a3f79e8dae3227e834aea824
description: Use a Data 360 sandbox to test data ingestion, modeling, and identity resolution without affecting live customer profiles. A sandbox provides a secure testing environment by copying metadata from your production Data 360 org. Sandbox usage consumes credits from your production org.
products:
  - Data 360
release: "264"
---
# Data 360 in a Sandbox

Use a Data 360 sandbox to test data ingestion, modeling, and identity resolution without affecting live customer profiles. A sandbox provides a secure testing environment by copying metadata from your production Data 360 org. Sandbox usage consumes credits from your production org.

## Benefits of a Sandbox Environment

With sandboxes and deployment tools, you can:

- Test changes against copies of your production data and users.
- Provide a training environment.
- Test AppExchange packages or integrations.
- Isolate customization and development work from your production environment until you’re ready to deploy changes.

## Types of Sandboxes

Data 360 supports all sandbox types: Developer, Developer Pro, Partial Copy, and Full Copy. When you provision Data 360 in a sandbox, it contains only metadata. You can't replicate data even in Partial Copy and Full Copy sandboxes.

## Data 360 Sandbox Storage and Limits

Data 360 sandboxes follow production limits and guidelines. They bypass the storage restrictions of Salesforce sandboxes, such as the 200-MB limit for Developer sandboxes.

## Data 360 License and Setup Requirements

To use Data 360 in a sandbox, provision Data Cloud licenses and maintain an active Data 360 tenant in your production org. The sandbox depends on this production setup. To activate Data 360 in the sandbox, first turn on and configure it in production.

## Supported Features

This table lists the Data 360 features available in a Data 360 sandbox and describes their expected behavior.

Data 360 Feature

The specific Data 360 capability or feature.

Functional in Sandbox

The feature operates in the sandbox environment.

Replicated in Sandbox

The sandbox copies the feature's metadata from your production org during creation.

Deployable from Sandbox

You can deploy the feature's configuration changes from the sandbox to your production org.

When you create a sandbox, it excludes some Data 360 features from production replication. However, you can manually recreate these features in the sandbox. For available features, you can create objects directly in your sandbox. These objects remain local to the sandbox environment and bypass deployment back to production.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50287e151">Data 360 Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50287e154">Functional in Sandbox</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d50287e157">Replicated in Sandbox</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d50287e160">Deployable from Sandbox</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation: Amazon S3</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><a name="c360_a_data_cloud_sandbox__image_uyv_nvz_k2c"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_uyv_nvz_k2c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation: SFTP, Microsoft Azure, GCS</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><a name="c360_a_data_cloud_sandbox__image_rr3_yvz_k2c"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_rr3_yvz_k2c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation: Marketing Cloud</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><a name="c360_a_data_cloud_sandbox__image_szb_bwz_k2c"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_szb_bwz_k2c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation: Native - Data Cloud</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation: Commerce Cloud, Loyalty, Marketing Cloud Personalization</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">
              <p style="margin-bottom:0;">Activation: AgentExchange partners (Liveramp, Criteo, Tradedesk)</p>
            </td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation: API Activation</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation: Ad Audiences partners (See Note)</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation: Communication capping enabled (Marketing Cloud, SFTP, and Microsoft
              Azure)</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation: Activation Templates </td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation: Batch DMO</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation: Streaming (CAPI targets)</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation target: Amazon S3</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation target: SFTP, Microsoft Azure, GCS</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation target: Marketing Cloud</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation target: Native - Data 360</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation target: Commerce Cloud, Loyalty, Marketing Cloud
              Personalization</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation target: AgentExchange partners (Liveramp, Criteo, Tradedesk)</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation target: Ad Audiences partners (See Note)</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Activation target: Communication capping enabled (Marketing Cloud, SFTP, and
              Microsoft Azure)</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Advertising Audiences: Marketing Cloud Advertising Studio</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Zero Copy - Databricks</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Zero Copy - Google BigQuery</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Zero Copy - Redshift</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Zero Copy - Snowflake</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Calculated insight - builder</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Calculated insight - SQL</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Calculated insight - streaming</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><a name="c360_a_data_cloud_sandbox__image_otm_c52_ldc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_otm_c52_ldc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Clean room - packages</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Clean room - mapped templates</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Clean room - collaborations</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Connector - Amazon S3</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Connector - Amazon Kinesis</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><a name="c360_a_data_cloud_sandbox__image_sxs_1t2_ldc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_sxs_1t2_ldc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><a name="c360_a_data_cloud_sandbox__image_o1v_1t2_ldc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_o1v_1t2_ldc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Connector - Azure</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Connector - B2C</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Connector - CRM</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Connector - Google Cloud Storage</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Connector - Ingestion API</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Connector - Marketing Cloud Account Engagement</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><a name="c360_a_data_cloud_sandbox__image_qz3_vh4_sdc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_qz3_vh4_sdc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><a name="c360_a_data_cloud_sandbox__image_b4p_vh4_sdc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_b4p_vh4_sdc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><a name="c360_a_data_cloud_sandbox__image_bnv_vh4_sdc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_bnv_vh4_sdc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Connector - Marketing Cloud Engagement</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Connector - Marketing Cloud Personalization</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Connector - Mobile SDK</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Connector - Snowflake</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Connector - Web SDK</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Data action - CRM</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><a name="c360_a_data_cloud_sandbox__image_sfr_by2_ldc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_sfr_by2_ldc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Data action - Marketing Cloud Engagement</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><a name="c360_a_data_cloud_sandbox__image_anv_by2_ldc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_anv_by2_ldc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><a name="c360_a_data_cloud_sandbox__image_skx_by2_ldc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_skx_by2_ldc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Data action - Webhook</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><a name="c360_a_data_cloud_sandbox__image_qqb_cy2_ldc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_qqb_cy2_ldc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><a name="c360_a_data_cloud_sandbox__image_pgd_cy2_ldc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_pgd_cy2_ldc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Data action target - Marketing Cloud Engagement</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Data action target - Salesforce Platform</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Data action target - Webhook</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Data 360 reports</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Data graph</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Data Governance - Tag</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Data lake object (DLO)</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Data model object (DMO)</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Data share</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Data share target - Snowflake</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Data space - custom</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Data space - default</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Data transform - batch and streaming</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Einstein Studio</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Identity resolution</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Private Connect for Data Cloud</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><a name="c360_a_data_cloud_sandbox__image_s42_j3v_pfc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_s42_j3v_pfc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><a name="c360_a_data_cloud_sandbox__image_sb3_j3v_pfc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_sb3_j3v_pfc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Salesforce Platform - Data Cloud enrichments - copy fields</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Salesforce Platform - Data Cloud enrichments - related lists</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Salesforce Platform - Flow</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><a name="c360_a_data_cloud_sandbox__image_bh4_y5l_ldc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_bh4_y5l_ldc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><a name="c360_a_data_cloud_sandbox__image_u2t_lbs_22c"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_u2t_lbs_22c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Salesforce Platform - Lightning Web Components</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><a name="c360_a_data_cloud_sandbox__image_qh5_fvl_ldc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_qh5_fvl_ldc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><a name="c360_a_data_cloud_sandbox__image_otv_fvl_ldc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_otv_fvl_ldc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Salesforce Platform - Data Clean Room</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><a name="c360_a_data_cloud_sandbox__image_hwv_qvl_ldc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_hwv_qvl_ldc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><a name="c360_a_data_cloud_sandbox__image_grb_rvl_ldc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_grb_rvl_ldc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Salesforce Platform - Apex</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><a name="c360_a_data_cloud_sandbox__image_pzk_tvl_ldc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_pzk_tvl_ldc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><a name="c360_a_data_cloud_sandbox__image_t2n_tvl_ldc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_t2n_tvl_ldc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Search Index Configurations</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Service Intelligence</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><a name="c360_a_data_cloud_sandbox__image_ld4_jgx_mhc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_ld4_jgx_mhc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><a name="c360_a_data_cloud_sandbox__image_mft_jgx_mhc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_mft_jgx_mhc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><a name="c360_a_data_cloud_sandbox__image_dbz_jgx_mhc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_dbz_jgx_mhc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Standard Segment - DBT</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Standard Segment - Visual Builder</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><a name="c360_a_data_cloud_sandbox__image_vcq_lky_kdc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_vcq_lky_kdc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><a name="c360_a_data_cloud_sandbox__image_s4t_lky_kdc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_s4t_lky_kdc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Segment - Real-Time</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Segment - Waterfall</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><a name="c360_a_data_cloud_sandbox__image_vmj_tb1_l2c"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_vmj_tb1_l2c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Unstructured Data Lake Object (DLO)</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><a name="c360_a_data_cloud_sandbox__image_zgb_y1x_w2c"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_zgb_y1x_w2c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/crossmark.png" alt="red crossmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Data 360 Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d50287e151 ">Unstructured Data Model Object (DMO)</td>

            <td data-label="Functional in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e154 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Replicated in Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e157 "><a name="c360_a_data_cloud_sandbox__image_uh4_yvl_ldc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_uh4_yvl_ldc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

            <td data-label="Deployable from Sandbox" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50287e160 "><a name="c360_a_data_cloud_sandbox__image_w1q_yvl_ldc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="c360_a_data_cloud_sandbox__image_w1q_yvl_ldc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span></td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note In a sandbox, you cannot authenticate to or activate data to Ad Audience platforms. However, you can still create Ad Audience activation targets, create activations, and map your data to test the payload.

## Additional Resources

To learn more about this topic, review the associated Trailhead content.

![Trailhead icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_trailhead_alt.png)[Data 360 Sandboxes](https://trailhead.salesforce.com/content/learn/modules/data-360-sandboxes?trail_id=data-360-develop-and-build-solutions)

![Graphic divider](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Comms_DC_Divider_tan.png)

- **[Considerations for Sandbox in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_consideration.htm&release=264.0.0&type=5)**  
    Refer to these considerations when creating a sandbox and deploying changes from a sandbox in Data 360.
- **[Billing Considerations for Data 360 Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_billing_considerations.htm&release=264.0.0&type=5)**  
    Understand how Data 360 sandbox usage consumes flex credits and learn strategies to reduce sandbox costs.
- **[Create a Data 360 Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_create.htm&release=264.0.0&type=5)**  
    Develop, test, and train on Data 360 without affecting your production org. Data 360 supports all sandbox types—Developer, Developer Pro, Partial Copy, and Full Copy—but provisions only metadata. Even when you create Partial Copy or Full Copy sandboxes, your production data stays protected. No data is replicated to Data 360 sandboxes.
- **[Remove Legacy Metadata from a Data 360 Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_remove_legacy_metadata_in_data360_sandbox.htm&release=264.0.0&type=5)**  
    Data 360 sandboxes configured before August 2024 may contain legacy metadata. Use the cleanup process to remove legacy metadata from the sandbox.
- **[Deploy Data 360 Changes Across Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_deploy.htm&release=264.0.0&type=5)**  
    You can make Data 360 changes in a sandbox and then deploy them to a production org or another sandbox org. Additionally, you can deploy changes from one production org to another production by using a sandbox. Use a DevOps data kit and a change set to deploy the changes to a production org.
- **[Replicate Data 360 Configurations Using Local Data Kits](https://help.salesforce.com/s/articleView?id=data.c360_a_replicate_data360_configurations_using_local_data_kits.htm&release=264.0.0&type=5)**  
    Move Data 360 metadata and process definitions between data spaces within the same sandbox using the local data kit deployment method. Create a standard data kit in your default data space, and then use a change set to deploy it to other data spaces.
- **[Replicate Data 360 Sandboxes Using Cloning](https://help.salesforce.com/s/articleView?id=data.c360_a_use_cloning_to_replicate_data360_sandboxes.htm&release=264.0.0&type=5)**  
    Clone an existing parent sandbox to reuse Data 360 metadata and configurations, create testing environments faster, and streamline complex DevOps workflows. When you clone a sandbox with Data 360 provisioned, you automatically carry over the same Data 360 metadata and configurations to the cloned sandbox. This process saves setup time and avoids manual configuration.
- **[Deploy Direct-DMO Customizations to Production with Sandbox Mergeback](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_mergeback.htm&release=264.0.0&type=5)**  
    Starting in Winter '26, you can package and deploy customizations containing direct data model object (DMO) relationship metadata from sandbox to production environments.

#### See Also

- [_Salesforce Help_: Considerations for Sandbox in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_consideration.htm&release=264.0.0&type=5 "Refer to these considerations when creating a sandbox and deploying changes from a sandbox in Data 360.")
- [_Trailhead_: Data 360 Sandboxes](https://trailhead.salesforce.com/content/learn/modules/data-360-sandboxes?trail_id=data-360-develop-and-build-solutions)
- [_Salesforce Help_: Create a Data 360 Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_create.htm&type=5&language=en_US)
- [_Salesforce Help_: Deploy Data 360 Changes from a Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_deploy.htm&type=5&language=en_US)
- [_Salesforce Help_: Sandboxes: Staging Environments for Customizing and Testing](https://help.salesforce.com/s/articleView?id=platform.deploy_sandboxes_parent.htm&type=5&language=en_US)