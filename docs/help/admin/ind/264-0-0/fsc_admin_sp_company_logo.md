---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f825e457238d0998b5762ebdd62e5e10417fc03bbc74d98817784d592a4fefe
title: Incorporate Your Company Logo in Service Process Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_company_logo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_company_logo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c9fa8d1e4a88cfe470d90ef0b6c6f4d5bb007c9fc5a6b26b9df125c0c372188
description: Customize the acknowledgment emails sent to customers upon request submission by adding your company logo. Clone the autolaunched flow for the service process and update the header image URL to point to your hosted company logo.
products:
  - Financial Services
release: "264"
---
# Incorporate Your Company Logo in Service Process Communications

Customize the acknowledgment emails sent to customers upon request submission by adding your company logo. Clone the autolaunched flow for the service process and update the header image URL to point to your hosted company logo.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124268e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124268e75 ">To activate and deactivate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124268e75 ">Manage flow</td>

          </tr>
        </tbody>
      </table>

Service processes use standard autolaunched flows to send an automatic acknowledgment email to customers immediately after they submit a request. By default, these emails use a generic header. Clone the specific email flow for your service process and update the HeaderImageURL constant to show your company's logo.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Setting up the company logo in service process communications isn’t applicable for the Address Update and Fee Reversal service processes.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. In the list view, find and select the autolaunched flow responsible for sending an email for your specific service process. You can find the name of the required autolaunched flow in [Financial Service Processes Artifacts and Components](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_unified_ctlg_artfts_cmpnts.htm&release=264.0.0&type=5 "Learn about the artifacts and components required for setting up banking, wealth management, and insurance service processes. Know the exact API names for Omniscripts, flow orchestrators, and integration definitions necessary for installing the prebuilt service process templates in the Unified Catalog.").
3. Save the flow as a new flow.
4. Enter the label and the API name for the service process flow as mentioned in [Financial Service Processes Artifacts and Components](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_unified_ctlg_artfts_cmpnts.htm&release=264.0.0&type=5 "Learn about the artifacts and components required for setting up banking, wealth management, and insurance service processes. Know the exact API names for Omniscripts, flow orchestrators, and integration definitions necessary for installing the prebuilt service process templates in the Unified Catalog.").
5. On the upper-left corner of the page, click the Toolbox icon.
6. In the Toolbox pane, under Constants, select **HeaderImageURL**.
7. In the Value field, enter the location in your system where you saved the company logo.
8. Save and activate the flow.
9. Link the new flow to the orchestration that you created for the service process in [Prepare the Components Required for Your Service Process Setup](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_prep_cmpnts.htm&release=264.0.0&type=5 "Clone the specific Omniscripts and flow orchestrators before you install the service process template. The installation process links to these components by their API names.").
    1. Open the orchestration, and go to the Notify Account of <Service\_Process\_Name> Request step.
    2. Update the action value with the name of the flow that you created.