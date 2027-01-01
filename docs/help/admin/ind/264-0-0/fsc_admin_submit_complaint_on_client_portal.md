---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bb559ad8a9ae18db14d69a601aa63e9482740ef1e2009e96bec71c4182f5ca9
title: Submit a Customer Complaint on Financial Services Client Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_submit_complaint_on_client_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_submit_complaint_on_client_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b90b10dce451a3cd572ef07df4819599b3f2d554b37f461d966ad208959fa0d
description: Complete the complaint intake form to submit your complaint about a product or a service.
products:
  - Financial Services
release: "264"
---
# Submit a Customer Complaint on Financial Services Client Portal

Complete the complaint intake form to submit your complaint about a product or a service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d216752e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216752e60 ">To submit complaint on Financial Services Client Portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216752e60 ">
              <p>OmniStudio Runtime for Communities</p>
              <p>AND</p>
              <p>Financial Services For Customer Community</p>
              <p>OR</p>
              <p>Financial Services For Customer Community Login</p>
              <p>OR</p>
              <p>Financial Services For Customer Community Plus</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services For Customer Community Plus Login</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Log in to the Financial Services Client Portal.
2. To launch the complaint intake form, find and select the complaint intake page or action on the portal.
    
    If your account has past complaints, they’re listed. Review the complaints before adding a new one.
3. Select the preferred communication mode and click **Next**.
4. Add the complaint details.
    1. Select the product or service for which you want to raise a complaint.
        
        If the product or service is associated with a financial account, you can select the appropriate financial account.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note Only the financial accounts for which the community user is a primary owner are shown.
    2. For Complaint Type, select a category to which the complaint belongs.
        
        The values in the Complaint Type dropdown are based on the product or service that’s selected.
    3. For Complaint SubType, select a subcategory to which the complaint belongs.
        
        The values in the Complaint SubType dropdown are based on the Complaint Type.
    4. Upload any supporting documents related to the complaint and click **Next**.
5. Review the information and click **Submit**.
    
    A case is created in Salesforce for the submitted complaint. To view the case details, go to the Cases page on the portal.