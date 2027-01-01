---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adf384922fd6c9d1c54f30691b14a41f4a041e04381931a1a7bafe736de15111
title: Manage Approvals in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_user_concept_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_user_concept_approvals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 492d262946e14ec8c35fe29867e60a645a5849c7f1d0f8a8ae38ccf205010975
description: Respond to approval requests and understand how to manage the stages of an approval process.
products:
  - Public Sector
release: "264"
---
# Manage Approvals in Public Sector

Respond to approval requests and understand how to manage the stages of an approval process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Respond to Approval Requests

Open an item to approve, review the application’s details, and approve, reject, or reassign an approval request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34268e90">User Permissions
                  Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34268e90 ">To respond to an approval request:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34268e90 ">Read on the associated record</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34268e90 ">To create visits:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34268e90 ">
                  <p>Public Sector Access</p>
                  <p>OR</p>
                  <p>Public Sector Field Access</p>
                  <p>OR</p>
                  <p style="margin-bottom:0;">Industries Visit</p>
                </td>

              </tr>
            </tbody>
          </table>

1. On the home page, in the Items to Approve component, select a business license application or an individual application.
2. To check the application’s supporting documents, on the application record page, in the Files related list, click an attached file.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note If you don’t see the Files related list—or any of the other tabs or related lists we mention here—ask your admin to add the missing element to the application page layout.
3. To check application-related records such as visits, regulatory code violations, and enforcement actions, go to the **Unified View** tab.
    
    ![The Unified View component on a business license application page that shows related visits, regulatory code violations, enforcement actions, and transaction fees](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_unified_view.png)
4. To create a visit, on the Visits related list, click **New**. Or, if your admin has configured it, click the **Create Visit** quick action button.
5. To check place or asset details, go to the Authorization Application Places or Authorization Application Assets related list.
6. In the Items to Approve component, use the Approve, Reject, and Reassign quick action buttons to respond to the approval request.
    
    ![The Items to Approve component with the Approve, Reject, and Reassign quick action buttons showing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_items_to_approve.png)

## Understand Approval Process Stages

Application approval processes typically involve multiple stages in which different reviewers each sign off on part of the process. Reviewers can reject an application and give comments explaining reasons for a rejection, which an applicant can use to address and resubmit the application. Use application statuses to move an application through a multistage approval process. For example:

- When a license application is submitted, your admin can configure an automated process that sends the application for approval with Reviewer 1. At this point, the application status is **Submitted**.
- The first reviewer examines the application for inconsistencies and approves it. The status of the application changes to **Intake Complete**, and the application is added to the next reviewer’s approval requests.
- The second reviewer verifies the supported documents and finds they’re complete. The application status changes to **Ready for Inspection**, and the application is added to the compliance officer’s approval requests.
- The compliance officer creates an inspection visit and assigns it to an inspector. The inspector visits the business premises and conducts the inspection. When the inspector finishes and approves the application, the application status changes to **Approved**.
- The approver issues a license and the application status changes to **Issued**.

#### See Also

- [Respond to an Approval Request](https://help.salesforce.com/s/articleView?id=platform.approvals_processing_approval_requests_parent.htm&type=5&language=en_US)
- [Manage Multiple Approval Requests](https://help.salesforce.com/s/articleView?id=platform.data_approval_requests.htm&type=5&language=en_US)