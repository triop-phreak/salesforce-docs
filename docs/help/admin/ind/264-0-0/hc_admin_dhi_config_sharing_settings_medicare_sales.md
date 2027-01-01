---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccf2e4aa98554f1e6370e4da3bc80a5086ab380443a8a442972ceba2cd3f4aaa
title: Define Sharing Settings for Medicare Sales Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_dhi_config_sharing_settings_medicare_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_config_sharing_settings_medicare_sales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f15dca473b7835d65679e979e762b0d21e2156d6367830e96d665aad8a3818b
description: Update the organization-wide default external access so Medicare sales users can create an identity and work with quotes, opportunities, and provider data.
products:
  - Health
release: "264"
---
# Define Sharing Settings for Medicare Sales Users

Update the organization-wide default external access so Medicare sales users can create an identity and work with quotes, opportunities, and provider data.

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
                <strong>Unlimited</strong> Editions with Health Cloud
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d60090e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60090e65 ">To set sharing defaults:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60090e65 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

Complete [Define Sharing Settings for DHI Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_config_sharing_settings.htm&release=264.0.0&type=5 "Set the organization-wide default external access that partner users need for quotes, census records, accounts, opportunities, and catalog data.") first. This topic replaces the defaults for Quote, Opportunity, and Account.

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. In Organization-Wide Defaults, click **Edit**.
3. Set Default External Access for each object, and then save your changes.
    
    Quote changes from Public Read/Write to Public Read Only. Opportunity and Account change from Public Read Only to Public Read/Write so the user can create an identity.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60090e140">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60090e143">Default External Access</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d60090e140 ">Quote</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d60090e143 ">Public Read Only</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d60090e140 ">
                  <p>Opportunity</p>
                  <p>Account</p>
                  <p style="margin-bottom:0;">Opportunity Product Category</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d60090e143 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d60090e140 ">
                  <p>Care Provider Searchable Field</p>
                  <p>Product</p>
                  <p>Catalog</p>
                  <p>Formulary</p>
                  <p>Business Milestone</p>
                  <p>Healthcare Facility Network</p>
                  <p>Healthcare Provider</p>
                  <p style="margin-bottom:0;">Health Plan Formulary Item</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d60090e143 ">Public Read Only</td>

              </tr>
            </tbody>
          </table>