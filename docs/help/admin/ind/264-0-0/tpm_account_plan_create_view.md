---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80584a18808ad00608c820031f2bdbf7c6001ba0bc710597ded35078c9aceafe
title: Create a TPM Account Plan View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_account_plan_create_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_account_plan_create_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 086119ae2db0ed9ba2bf410e812445f2f3dd710725e01b22f315fb208df7980a
description: Configure filters for time frame, customer, and products into a named account plan view from the Trade Calendar P&L page. You can copy, rename, or edit views afterward.
products:
  - Consumer Goods
release: "264"
---
# Create a TPM Account Plan View

Configure filters for time frame, customer, and products into a named account plan view from the Trade Calendar P&L page. You can copy, rename, or edit views afterward.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77283e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77283e66 ">To create an account plan view:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77283e66 ">CGCloud KAM</td>

          </tr>
        </tbody>
      </table>

KAMs can create multiple account plan views, and each account plan view has a combination of filters that shows time frame, customer, and products.

When a KAM creates an account plan from the Trade Calendar view, the Trade Calender view filters are auto-applied to the account plan view.

1. From the App Launcher, find and select **Trade Calendar**.
2. Click **P&L**.
    
    The account plan view for the customer appears.
3. Click the gear icon.
4. Click **List View Controls** | **New**.
5. Enter a unique name, and then click **OK**.
    
    The system selects the new view as the current view.
6. On the Define Your View panel, select and configure the required filters.
7. Save your changes.

Follow similar steps to copy, rename, and edit an account plan view from List View Controls.