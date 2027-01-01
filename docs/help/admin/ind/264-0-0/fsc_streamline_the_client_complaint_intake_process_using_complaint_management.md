---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a4793ad4efb84ba96977423bb72156a663478781ec71418c5d65f83d96d615a
title: Set Up Complaint Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_streamline_the_client_complaint_intake_process_using_complaint_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_streamline_the_client_complaint_intake_process_using_complaint_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4e24428de312768b83a5162c05daefa871a85e2b0c0442543430f104732eed6
description: With Complaint Management, service agents can quickly capture customer complaints with a guided intake form.
products:
  - Financial Services
release: "264"
---
# Set Up Complaint Management

With Complaint Management, service agents can quickly capture customer complaints with a guided intake form.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Enterprise, and Unlimited editions where <span>Financial Services Cloud</span> is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d190825e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190825e61 ">To set up Complaint Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190825e61 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

Watch this video to learn about Complaint Management and how your service agents can quickly capture customer complaints with a guided intake form.

If you aren’t able to watch the video in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/play_btn.png) Complaint Management: Financial Services Cloud](https://salesforce.vidyard.com/watch/MUp3ijjr9i4sYfvrzuA9ap).

1. **[Configure the Public Complaint Object](https://help.salesforce.com/s/articleView?id=ind.fsc_extend_the_public_complaint_object.htm&release=264.0.0&type=5)**  
    To store the financial account of a customer who is raising a complaint, add a field to the Public Complaint object.
2. **[Assign Complaint Management Permissions to Users](https://help.salesforce.com/s/articleView?id=ind.fsc_assign_permissions_to_users.htm&release=264.0.0&type=5)**  
    To use the complaint intake process, assign relevant permissions to your users.
3. **[Add Complaint Status Picklist Values](https://help.salesforce.com/s/articleView?id=ind.fsc_update_picklist_values.htm&release=264.0.0&type=5)**  
    To indicate the status of a complaint, activate the picklist values.
4. **[Add Related Lists to the Case Page Layout](https://help.salesforce.com/s/articleView?id=ind.fsc_add_related_lists_to_the_case_page_layout.htm&release=264.0.0&type=5)**  
    When a complaint is submitted, a case record and the associated public complaint and case participant records are created. To track and monitor complaints, add these records as related lists to the Case page layout.
5. **[Add Fields to the Public Complaint Page Layout](https://help.salesforce.com/s/articleView?id=ind.fsc_add_fields_to_the_public_complaint_page_layout.htm&release=264.0.0&type=5)**  
    Add the fields that are required for complaint intake.
6. **[Associate the Complaint Intake Omniscript to an Action Launcher Deployment](https://help.salesforce.com/s/articleView?id=ind.fsc_associate_the_complaint_intake_omniscript_to_an_action_launcher_deployment.htm&release=264.0.0&type=5)**  
    The FSCComplaint/Intake Omniscript guides users in capturing a customer complaint.