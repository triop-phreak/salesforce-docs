---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 149e1f26acd88292ae62030ba2e3f5f9073cf6c62b10a9044a53cb4078bb20c6
title: Provision CMDB and Service Graph for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_provisioning.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_provisioning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 258ec3409972515d73d866ad78917d165917d841482f49d54954291d160aa3d7
description: Provision CMDB and Servicegraph to create the required CMDB environment and prepare your org for configuration. Provisioning creates a dedicated CMDB tenant and enables the required licenses, and services. Complete provisioning before configuring CMDB in Salesforce Go. Manual provisioning gives visibility into provisioning status and provides a clear recovery path if a previous attempt failed.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Provision CMDB and Service Graph for IT Services

Provision CMDB and Servicegraph to create the required CMDB environment and prepare your org for configuration. Provisioning creates a dedicated CMDB tenant and enables the required licenses, and services. Complete provisioning before configuring CMDB in Salesforce Go. Manual provisioning gives visibility into provisioning status and provides a clear recovery path if a previous attempt failed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75671e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75671e72 ">To provision CMDB:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75671e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Provisioning creates the CMDB tenant required for setup. Until provisioning completes, CMDB configuration and related features remain unavailable.

Provisioning runs in the background and you can leave the page while the job runs.

The page shows the current Provisioning Status and the stages of the job:

- Licenses Applied
- CMDB Services Enabled

If provisioning fails at any stage, the status shows Failed. You can rerun the provisioning job from this page.

1. From Setup, enter CMDB in the Quick Find box.
2. Select **CMDB and Service Graph** in Feature Settings.
3. Review the Provisioning Status section.
4. If the status is Not Provisioned or Failed, click **Provision CMDB**.
5. Wait until the status changes to Provisioned.
    
    Provisioning can take a few minutes. You can leave the page while the job runs.

When the status shows Provisioned, the details are populated in the Provisioning Activity section.

![Provisioned status for CMDB tenant](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/it_service/images/it_srvcs_cmdb_provisioning.png)

You can then click **Configure CMDB using Salesforce Go** to complete the CMDB setup. In Salesforce Go, you can turn on the CMDB feature, discovery options, and configure data population rules. Provisioning prepares the environment. Salesforce Go configures how your CMDB works. For more information, see [Set Up CMDB Using Salesforce Go](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_salesforcego.htm&release=264.0.0&type=5 "Swiftly set up your CMDB in just a few steps by using Salesforce Go. Use the guided setup experience to turn on the CMDB feature, discovery options, and configure data population rules. Reduce manual setup and unlock core CMDB functionalities with single activation flows.").