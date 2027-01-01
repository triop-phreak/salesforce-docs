---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e73715fd1af053a73f12930a012b705331bc5dd850bf7d18ba906252e8517db
title: Define Sharing Settings for DHI Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_dhi_config_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_config_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99f123e5553ee65e7dede0e13e3c713059bfb1c440f9b71e578b705ef2970b01
description: Set the organization-wide default external access that partner users need for quotes, census records, accounts, opportunities, and catalog data.
products:
  - Health
release: "264"
---
# Define Sharing Settings for DHI Users

Set the organization-wide default external access that partner users need for quotes, census records, accounts, opportunities, and catalog data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud, Digital Insurance, and Agentforce for Health
                Cloud add-on licenses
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d121186e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121186e65 ">To set sharing defaults:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121186e65 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. In Organization-Wide Defaults, click **Edit**.
3. Set Default External Access for each object, and then save your changes.
    
    Each object has one organization-wide default. Set these values for Digital Health Insurance.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121186e130">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121186e133">Default External Access</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d121186e130 ">
                  <p>Quote</p>
                  <p style="margin-bottom:0;">Group Census</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d121186e133 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d121186e130 ">
                  <p>Account</p>
                  <p>Opportunity</p>
                  <p>Product</p>
                  <p>Attribute Definition</p>
                  <p>Attribute Picklist</p>
                  <p>Catalog</p>
                  <p>Product Attribute Definition</p>
                  <p>Product Related Component</p>
                  <p>Product Related Component Override</p>
                  <p>Decision Matrices</p>
                  <p>Product Component Group</p>
                  <p>Product Classification Attribute</p>
                  <p>Product Component Group Override</p>
                  <p>Product Qualification</p>
                  <p>Product Configuration Rule</p>
                  <p>Product Configuration Flow</p>
                  <p>Product Classification</p>
                  <p style="margin-bottom:0;">Product Category Qualification</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d121186e133 ">Public Read Only</td>

              </tr>
            </tbody>
          </table>