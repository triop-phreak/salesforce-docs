---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4747e512d121bb6f7a2ba73474ddee2610a52523feb88092c556177dfb41f63c
title: Install the Service Process Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_install_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_install_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: add53c8e7a905b7bedd48c48d3e4b2f2ce3fb8b95781f7f6cfe5d1b5729b3340
description: Generate the unique product ID for your service process. The Product ID links your intake forms to their corresponding fulfillment flows.
products:
  - Financial Services
release: "264"
---
# Install the Service Process Template

Generate the unique product ID for your service process. The Product ID links your intake forms to their corresponding fulfillment flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d270280e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d270280e75 ">To install a template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d270280e75 ">Industry Service Excellence admin user</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, select **Unified Catalog**, and then select **Templates**.
2. Open the template for the service process.
3. Click **Install**.
    
    Wait for the success message. You’re redirected to the newly created service process record.
4. In the browser URL of this new service process, copy the record ID, for example 01tDn00000Wxyz.
    
    01tDn00000Wxyz is the product ID for the service. You need this product ID to connect the service process to the intake Omniscript and the fulfillment flow orchestrator.

#### See Also

- [_Salesforce Help:_ Install a Service Process Template](https://help.salesforce.com/s/articleView?id=ind.uc_install_the_service_process_template.htm&language=en_US)