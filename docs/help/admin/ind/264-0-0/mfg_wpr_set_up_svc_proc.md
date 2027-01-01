---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99987938aea4ff695fecdff4718f09f20e0c85a32cffe6467112e3c72322b866
title: Set Up the Warranty Parts Return Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_wpr_set_up_svc_proc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_wpr_set_up_svc_proc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9696804ad5022b35bf1f9c6d55b83e3f28f9fe5a664dfd210082691f148486e9
description: Configure the Warranty Parts Return service process for parts associated with warranty claims.
products:
  - Manufacturing
release: "264"
---
# Set Up the Warranty Parts Return Service Process

Configure the Warranty Parts Return service process for parts associated with warranty claims.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96122e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96122e80 ">To set up the Warranty Parts Return service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96122e80 ">
              <p>Manufacturing Foundation User</p>
              <p>AND</p>
              <p>Warranty Lifecycle Management Psl</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Unified Catalog Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

The Warranty Parts Return service process uses Unified Catalog, OmniStudio, warranty claim data, and return order fulfillment. Complete these setup tasks in order.

1. Prepare your org for Warranty Parts Return.
2. Install and configure the Warranty Parts Return template.
3. **Optional:** Customize the Warranty Parts Return flow.
4. Configure record pages for Warranty Parts Return.
5. Configure object access for Warranty Parts Return.

- **[Prepare Your Org for Warranty Parts Return](https://help.salesforce.com/s/articleView?id=ind.mfg_wpr_prepare_org.htm&release=264.0.0&type=5)**  
    Provision the required licenses, assign permission set licenses, turn on features, and prepare the records that the Warranty Parts Return service process uses.
- **[Install and Configure the Warranty Parts Return Template](https://help.salesforce.com/s/articleView?id=ind.mfg_wpr_install_configure_template.htm&release=264.0.0&type=5)**  
    Install the Warranty Parts Return template from Unified Catalog, connect its Product2 record to the intake OmniScript, and activate the service process.
- **[Customize the Warranty Parts Return Flow](https://help.salesforce.com/s/articleView?id=ind.mfg_wpr_customize_flow.htm&release=264.0.0&type=5)**  
    Optionally replace the confirmation-email header image in the Process Warranty Parts Return flow with an image that represents your company.
- **[Configure Record Pages for Warranty Parts Return](https://help.salesforce.com/s/articleView?id=ind.mfg_wpr_configure_record_pages.htm&release=264.0.0&type=5)**  
    Add Action Launcher to the Account record page and service request attributes to the Case record page so that users can start and review Warranty Parts Return requests.
- **[Configure Object Access for Warranty Parts Return](https://help.salesforce.com/s/articleView?id=ind.mfg_wpr_configure_object_access.htm&release=264.0.0&type=5)**  
    Grant users access to the Case and Asset fields that the Warranty Parts Return service process uses.