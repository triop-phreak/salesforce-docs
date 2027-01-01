---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30f5dfd60fca64db918bb1366f472f8671ed591dee986502d78ed24f36ced4b5
title: Assemble Batches Before Deploying Metadata
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_assemble_batches.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_assemble_batches.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a60976d6a3cf78e052c4ccb3040900763e0bb2aedc1dd8085518a838c4d7f71
description: Your downloaded metadata zip file contains batches that can’t be deployed with other metadata. To successfully deploy your metadata, remove the unnecessary batches from the zip file.
products:
  - Consumer Goods
release: "264"
---
# Assemble Batches Before Deploying Metadata

Your downloaded metadata zip file contains batches that can’t be deployed with other metadata. To successfully deploy your metadata, remove the unnecessary batches from the zip file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

Here are the scenarios for removing the Promotion Sharing from the zip file.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d31873e58">Batches</th>
            <th class="slds-cell-wrap" scope="col" id="d31873e60">
              <p>Scenarios for retaining batch </p>
            </th>
            <th class="slds-cell-wrap" scope="col" id="d31873e63">
              <p>Scenarios for removing batch </p>
            </th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Batches" headers="d31873e58">Promotion Sharing</td>
            <td class="slds-cell-wrap" data-label="Scenarios for retaining batch" headers="d31873e60">The Promotion Sharing addon is requested for a specific business reason.</td>
            <td class="slds-cell-wrap" data-label="Scenarios for removing batch" headers="d31873e63">The Promotion sharing addon isn’t used as a feature in projects.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Batches" headers="d31873e58">&nbsp;</td>
            <td class="slds-cell-wrap" data-label="Scenarios for retaining batch" headers="d31873e60">&nbsp;</td>
            <td class="slds-cell-wrap" data-label="Scenarios for removing batch" headers="d31873e63">&nbsp;</td>
          </tr>
        </tbody></table>

1. Go to **CGCloudAddons** | **TPM** | **Batches**.
2. To remove the Promotion Sharing batch, remove the Promotion Sharing folder.