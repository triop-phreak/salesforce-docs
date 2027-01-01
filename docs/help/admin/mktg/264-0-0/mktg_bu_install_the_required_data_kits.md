---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efb5a7ecbe6fc8825bc594dc00b84707e02170ead755ba563690b4d227d8ee09
title: Install the Required Data Kits for a Business Unit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_bu_install_the_required_data_kits.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_install_the_required_data_kits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 673b947993f04f281476aa1145079ecfed895a7fb5bddb2928832834bb7236c0
description: Data kits and packages contain the objects, fields, and data connections that make Marketing Cloud Next work. You install data kits in each data space that supports a business unit. After you install the data kits, most of the related data streams are deployed. In some cases, you manually deploy the data streams in Data Cloud.
products:
  - Marketing
release: "264"
---
# Install the Required Data Kits for a Business Unit

Data kits and packages contain the objects, fields, and data connections that make Marketing Cloud Next work. You install data kits in each data space that supports a business unit. After you install the data kits, most of the related data streams are deployed. In some cases, you manually deploy the data streams in Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d93285e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93285e72 ">To install data kits and packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93285e72 ">
              <p>System Administrator profile </p>
              <p>AND </p>
              <p style="margin-bottom:0;"><span>Data Cloud Architect</span> AND Marketing Cloud Admin
                permission sets</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93285e72 ">To deploy data streams:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93285e72 "><span>Data Cloud Architect</span> permission set</td>

          </tr>
        </tbody>
      </table>

Data streams consume Data Cloud credits based on the amount of batch data being processed. See [Data Cloud Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&language=en_US&type=5).

1. From Setup, in the Quick Find box, enter Business Units and select it.
2. From the Business Units page, select a business unit.
3. Click **Basic Settings**.
4. In the Install Marketing Data Kits section, click **Install** or **Update**.
    
    If you’re installing for the first time, the listed data kits are installed and their related data streams are deployed automatically. If you’re updating data kits, you must manually redeploy the ingestion streams. See [Manually Deploy the Updated Data Streams](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_kits_install_main.htm&type=5&language=en_US).
5. Repeat steps 1–4 for each business unit.
    
    This process takes a few minutes. The status of each data kit and its related data streams is shown, so that you can confirm that they’re installed and deployed successfully.