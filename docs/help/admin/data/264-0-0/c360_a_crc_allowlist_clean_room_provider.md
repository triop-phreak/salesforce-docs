---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dba46337264d1e81c7d9cf568aafe8425dc535a4056de586f1f6cd334ddabd9
title: Allowlist a Clean Room Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_allowlist_clean_room_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_allowlist_clean_room_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: faad6533e8661dddcdce4eb28916567181bedc55ce827e138403f17a2e51961f
description: To collaborate directly with a trusted peer, add them to your Data 360 org allowlist. In a peer-to-peer clean room collaboration, you don't need a clean room package to create a clean room collaboration with them.
products:
  - Data 360
release: "264"
---
# Allowlist a Clean Room Provider

To collaborate directly with a trusted peer, add them to your Data 360 org allowlist. In a peer-to-peer clean room collaboration, you don't need a clean room package to create a clean room collaboration with them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> Edition (home org)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">You can’t receive or accept collaboration invitations in Developer Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d211870e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d211870e67 ">To add a provider to an allowlist:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d211870e67 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

Get these values from the provider.

- Provider's Enterprise Org ID
- Provider's Domain URL
- Provider's Offcore Tenant ID

To find these values, ask the provider to open a new **Data Share Target** window in Data 360. See step 1 in [Create a Clean Room Package](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_create_clean_room_package.htm&release=264.0.0&type=5 "Create a clean room package containing the collaboration templates for consumers to start collaborations with your company. Post it to the Data 360 Collaboration Network (DCN) so consumers can download it.")

1. In Data Cloud Setup, under Salesforce Integrations, select **Data Cloud Org Allowlist**.
2. Click **New**.
3. Enter the provider’s Salesforce information. Ensure that these values are correct. If these values are incorrect, the collaboration fails.
4. In the Feature field, select **Data Clean Room** and add an optional description.
5. Click **Save**.