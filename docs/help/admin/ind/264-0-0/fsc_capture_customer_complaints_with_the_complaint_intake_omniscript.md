---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18fddf6fd7b5bebfa4bf0ff492eb454af41cb916e07280919b72945eaf1f4a7a
title: Submit a Customer Complaint
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_capture_customer_complaints_with_the_complaint_intake_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_capture_customer_complaints_with_the_complaint_intake_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24f67a537d1b77c8c04a1d8ef117041e1df547488631aee1d4f671a4a8833178
description: Your service agents can capture and submit a customer complaint through the complaint intake OmniScript. A case is then created in Salesforce.
products:
  - Financial Services
release: "264"
---
# Submit a Customer Complaint

Your service agents can capture and submit a customer complaint through the complaint intake OmniScript. A case is then created in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d172231e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172231e60 ">To submit a complaint</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172231e60 ">
              <p>OmniStudio User</p>
              <p>AND</p>
              <p>Read and View All Records permissions for Omni Processes object</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the customer’s Person Account record page, in the action launcher, click **Manage Complaints**.
    
    If the Person Account has past complaints, they’re listed. Review the complaints before adding a new one.
2. Add the complainant details.
    1. Select the preferred communication mode.
        
        If the customer isn’t the complainant, then check if the complainant has a related account or contact. If an account or contact exists, select it. If not, create an account for the complainant.
    2. Click **Next**.
3. Add the complaint details.
    1. Select the product or service for which the customer has raised a complaint.
        
        If the product or service is associated with a financial account, you can select the appropriate financial account.
    2. For Complaint Type, select a category to which the complaint belongs.
        
        The values in the Complaint Type dropdown are based on the product or service that’s selected.
    3. For Complaint SubType, select a subcategory to which the complaint belongs.
        
        The values in the Complaint SubType dropdown are based on the Complaint Type.
    4. Upload any supporting documents related to the complaint and click **Next**.
4. Review the information and click **Submit**.
    
    A case is created in Salesforce for the submitted complaint.