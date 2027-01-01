---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bef56275361b19a0080012a6dd6bdc382d25552930c1981fb57405e24561968
title: Learn About Migrating from Process Builder to Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_tpm_process_builder_to_flow_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_tpm_process_builder_to_flow_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62be0de9419fe4785ca1d1e6c70321c8ef6511cea1422f0d743a545f8ca7bcbd
description: Process builders are no longer included in the additional metadata static resource folder, instead they’re included in the managed package as flows.
products:
  - Consumer Goods
release: "264"
---
# Learn About Migrating from Process Builder to Flows

Process builders are no longer included in the additional metadata static resource folder, instead they’re included in the managed package as flows.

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

We recommend you to transition to flows in a phased manner. The new flows are a part of the managed package and are inactive. Use them as a starting point for customization. Any changes made to the existing process builders must also be applied manually to the new flows.

Verify if the process builder is active and check for the corresponding flow, deactivate the process builder, activate the equivalent flow, and test its behavior. These changes apply to the new customers and the existing customers who upgrade to the managed package.

  
| Process Builder/Flow Name | Flow Name | Annotation |
| --- | --- | --- |
| Adjust External Id Account Extension | CGCloud : Adjust External Id Account Extension Flow | — |
| Report Configuration Off Platform Synchronization | — | This Process has been replaced with a queueable job that is executed on a record save. Disable to the old process to automatically activate the new behavior. |
| RTR Notification | — | This is deprecated in TPM and can be disabled. |