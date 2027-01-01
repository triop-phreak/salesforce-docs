---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5f21281cc410671869cc7984e05f9ee48c64b2ef6a48d7d41184bd8c6b45ea1
title: EKM in a Sandbox Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_ekm_use_ekm_in_the_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_use_ekm_in_the_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e8dddbd9dbf688c2145ba14d94f62769ac126d98063026fbfff6f5f0868e374
description: A sandbox org that’s copied, refreshed, or cloned from a source org that uses EKM keys is granted minimum access to the source org’s keys, so that it can decrypt any encrypted data it inherited from the source org. A sandbox org can’t manage its source org's keys in any way, because sandboxes have limited access to those keys. Rotate the keys in a sandbox org as soon as you create it.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# EKM in a Sandbox Org

A sandbox org that’s copied, refreshed, or cloned from a source org that uses EKM keys is granted minimum access to the source org’s keys, so that it can decrypt any encrypted data it inherited from the source org. A sandbox org can’t manage its source org's keys in any way, because sandboxes have limited access to those keys. Rotate the keys in a sandbox org as soon as you create it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service. Data 360 customers must also have the Platform Encryption for Consumption license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87666e71">User
            Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87666e71 ">To generate, destroy, export, import, upload, and configure
            tenant secrets and customer-supplied key material:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87666e71 ">Manage Encryption Keys</td>

        </tr>
      </tbody>
    </table>

When you create, refresh or clone a sandbox, the sandbox retains limited (read only) access to keys that were used to encrypt data the sandbox inherits. This is so you can decrypt the content.

Providing limited EKM key access is essential to ensure a consistent experience in your sandbox orgs. We strongly recommend that you rotate your keys on newly created sandbox orgs and sync your data via Encryption Statistics right away. By rotating your keys, you avoid complications that could happen if the original encryption keys are deactivated or destroyed. More specifically:

- In order to access their source org’s keys, sandboxes must share their source org's region when using EKM.
- Consider changes in the source org's external KMS Key Policy that restrict source org access to data encryption keys. These changes propagate to the sandbox orgs that still depend on those keys at the time of change. If you rotate your keys, your sandbox is unaffected by changes in the source org’s key policies.
- We recommend that you clone a sandbox only after you rotate your keys and sync all the encrypted data in the original sandbox.
- Access to keys is automatically extended at the time of sandbox creation, refresh or clone. We also remove such access to EKM-based keys at the time of permanent sandbox org deletion.
- When you clone a sandbox org (with EKM keys), access is extended only for the EKM keys that belong to the source sandbox org, not any keys that the sandbox org inherited between the time the original sandbox was created and the time the clone was created.

#### See Also

- [Get Statistics About Your Encryption Coverage](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_stats.htm&release=264.0.0&type=5 "The Encryption Statistics page provides an overview of all data encrypted with Shield Platform Encryption. This information helps you to stay on top of your key rotation and management tasks. You can also use encryption statistics to identify which objects and fields you may want to update after you rotate your key material.")