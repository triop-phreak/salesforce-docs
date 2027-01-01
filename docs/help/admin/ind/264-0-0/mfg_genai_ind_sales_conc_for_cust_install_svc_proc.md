---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b449df0b394af175261592e7dca07135f1c5119f40479a43b575164c8a18c82
title: Install the Sales Concierge Service Process Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_ind_sales_conc_for_cust_install_svc_proc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_ind_sales_conc_for_cust_install_svc_proc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e41831d24fe3b8b8e5001ce2e241eea8e074b4974d3d87e2d9af38e0086b1c2f
description: Activate the service process template from Unified Catalog, then copy its Product2 record ID. You replace placeholders in the Sales Concierge flows with this ID.
products:
  - Manufacturing
release: "264"
---
# Install the Sales Concierge Service Process Template

Activate the service process template from Unified Catalog, then copy its Product2 record ID. You replace placeholders in the Sales Concierge flows with this ID.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with the Agentforce for Manufacturing add-on or
                included in Agentforce 1 Manufacturing Edition. Requires each user to have the
                Agentforce for Manufacturing add-on to access the action.
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110845e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110845e72 ">To install a Unified Catalog template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110845e72 ">
              <p>Unified Catalog Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Context Service Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Complete Prepare Your Org and Configure User Permissions for Industries Sales Concierge for Customers.

The Sales Concierge service process (developer name SlsCncrgMfgSvcProc\_SalesConcierge) creates the Product2 record that the agent flows use to create cases for quotes and appraisals.

1. From the App Launcher, search for and select **Unified Catalog**.
2. Go to the Home tab.
3. Click **Templates**.
4. Search for and select Sales Concierge.
5. Install and activate the template.
    
    A Product2 record is created for the service process definition.
6. Open the installed service process record and copy its Product2 record ID from the URL.
    
    You replace the service process ID placeholders in the cloned Sales Concierge flows with this ID.