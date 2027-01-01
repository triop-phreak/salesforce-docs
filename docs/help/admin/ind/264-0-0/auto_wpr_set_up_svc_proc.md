---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 770e2dd900f82405faddf51e92f11f9aec450dc48a0d8c67b69026150bcaa6c9
title: Set Up the Warranty Parts Return Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_wpr_set_up_svc_proc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_wpr_set_up_svc_proc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 020219b446301693e1900a2fc0911bf30bc68134d867048a129a385612332a90
description: Configure the Warranty Parts Return service process for parts associated with warranty claims.
products:
  - Automotive
release: "264"
---
# Set Up the Warranty Parts Return Service Process

Configure the Warranty Parts Return service process for parts associated with warranty claims.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d109595e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109595e73 ">To set up the Warranty Parts Return service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109595e73 ">Automotive Foundation User AND Warranty Lifecycle Management Psl AND Product
              Catalog Management Designer</td>

          </tr>
        </tbody>
      </table>

Before you set up the service process, make sure that the Automotive Foundation User permission set is assigned to you and that you have the System Administrator profile.

The Warranty Parts Return service process uses Unified Catalog, OmniStudio, warranty claim data, and return order fulfillment. Complete these setup tasks in order.

1. Prepare your org for Warranty Parts Return.
2. Install and configure the Warranty Parts Return template.
3. **Optional:** Customize the Warranty Parts Return flow.
4. Configure record pages for Warranty Parts Return.
5. Configure object access for Warranty Parts Return.

- **[Prepare Your Org for Warranty Parts Return](https://help.salesforce.com/s/articleView?id=ind.auto_wpr_prepare_org.htm&release=264.0.0&type=5)**  
    Provision the required licenses, assign permission sets, turn on features, and prepare the records that the Warranty Parts Return service process uses.
- **[Install and Configure the Warranty Parts Return Template](https://help.salesforce.com/s/articleView?id=ind.auto_wpr_install_configure_template.htm&release=264.0.0&type=5)**  
    Install the Warranty Parts Return template from Unified Catalog, connect its Product2 record to the intake OmniScript, and activate the service process.
- **[Customize the Warranty Parts Return Flow](https://help.salesforce.com/s/articleView?id=ind.auto_wpr_customize_flow.htm&release=264.0.0&type=5)**  
    Optionally replace the confirmation-email header image in the Process Warranty Parts Return flow with an image that represents your organization.
- **[Configure Record Pages for Warranty Parts Return](https://help.salesforce.com/s/articleView?id=ind.auto_wpr_configure_record_pages.htm&release=264.0.0&type=5)**  
    Add Action Launcher to the Account record page and service request attributes to the Case record page so that users can start and review Warranty Parts Return requests.
- **[Configure Object Access for Warranty Parts Return](https://help.salesforce.com/s/articleView?id=ind.auto_wpr_configure_object_access.htm&release=264.0.0&type=5)**  
    Add the Is Recall Open field to the Asset page layout and grant users access to the Case and Asset fields that the Warranty Parts Return service process uses.