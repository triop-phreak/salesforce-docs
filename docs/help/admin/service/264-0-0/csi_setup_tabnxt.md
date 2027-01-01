---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9bdf2c9f043b64909034d36b658bd97753b376a5d9c5bddfee4503138dd7adc
title: Set up Tableau Next Analytics Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/csi_setup_tabnxt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.csi_setup_tabnxt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a493358c12c4aa6c952175f66545fb7ff78e605042acfc066e5ceefc0f227150
description: Install Tableau Next analytics dashboards to look at how customers interact with your company across different ways.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Set up Tableau Next Analytics Dashboards

Install Tableau Next analytics dashboards to look at how customers interact with your company across different ways.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Performance</strong>, and <strong class="uicontrol">Unlimited </strong>Editions with the TableauEinsteinPlatform license with TableauEinsteinAddOn along with <span>Data 360</span> enabled and the Customer Exprc Intel add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3049e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3049e74 ">To install the Customer Experience Intelligence Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3049e74 ">
              <p>Customer Experience Intelligence Admin </p>
              <p style="margin-bottom:0;">Tableau Next Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure that Customer Signals Intelligence is successfully [activated in your org](https://help.salesforce.com/s/articleView?id=service.concept_cxi_setup.htm&type=5&language=en_US).

1. From Setup, go to Permission Sets and click **Customer Experience Analytics Admin**.
2. In the Apps section, click **Data Cloud Data Space Management**.
3. In Data Spaces, click **Edit** and enable the data space where CSI is installed.
4. Save your changes.
5. From Setup, [enable Tableau Next](https://help.salesforce.com/s/articleView?language=en_US&id=analytics.tua_admin_enable_tableau.htm&type=5).
6. From Quick Find, go to Customer Experience Intelligence.
7. In Set Up Tableau Analytics, click **Install**. If the install option isn't enabled, check if Customer Experience Intelligence is successfully activated in your org.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-customer_experience_intelligence-264-0-0-production-enus/bc445101-86f1-4f87-866a-b02f744e34e3/images/icon_note.png)
    
    Note To access the latest features and enhancements, we recommend that you migrate from CRM analytics to Tableau Next analytics. Once you install Tableau Next analytics, you can’t go back to using CRM analytics.