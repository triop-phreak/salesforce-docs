---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abc417a3453f816eb1bc243162916cd8a315cb0a09331611c7596d5fc134fbab
title: Authorization Request Process Setup for Payers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_utilization_management_prior_auth_processsetup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_prior_auth_processsetup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6ecd09a41112063c16eced4b2b51049ad0305fc709e7ad217d4b5766f9c1a75
description: Help users in your payer organization to easily handle and review authorization requests with a predefined app and a set of Omniscripts. These components present a centralized view of the information required for prior authorization and concurrent reviews, from eligibility check, to uploading supporting documents, to final approval.
products:
  - Health
release: "264"
---
# Authorization Request Process Setup for Payers

Help users in your payer organization to easily handle and review authorization requests with a predefined app and a set of Omniscripts. These components present a centralized view of the information required for prior authorization and concurrent reviews, from eligibility check, to uploading supporting documents, to final approval.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Authorization requests require additional setup. A few configurations such as setting up an Experience Cloud site, timeline parameters, custom reports, and case routing are optional and are dependent on your organization's needs.

Before you proceed with this setup, complete [Set Up Permissions and Data for Utilization Management](https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_prereq.htm&release=264.0.0&type=5 "To use Utilization Management, complete these prerequisites.").

- **[Authorization Request Process Flow in a Payer’s Office](https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_prior_auth_flow.htm&release=264.0.0&type=5)**  
    Utilization Management’s comprehensive approach for payers ensures that patients receive optimal medical care that’s delivered in the appropriate setting at the necessary time, while helping users properly manage high-cost care and hospitalizations.
- **[Enable the Utilization Management for Payers App](https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_app.htm&release=264.0.0&type=5)**  
    Simplify authorization request reviews and provide your users with a comprehensive view of requests by enabling the Utilization Management for Payers App.
- **[Define Payer Statuses for Authorization Requests](https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_status.htm&release=264.0.0&type=5)**  
    Care requests move through a series of steps from submission to approval. To get a clear understanding of the progress and assignment of requests, it’s critical to track the real-time status.
- **[Set Up Support Processes and Record Types for Payers](https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_record_types.htm&release=264.0.0&type=5)**  
    In order to use Omniscript processes included in Omnistudio, configure support processes and record types that support Utilization Management. Assign profiles and page layouts to record types to determine which record types apply when users create, edit, or view records.
- **[Set Up Care Request Configurations](https://help.salesforce.com/s/articleView?id=ind.admin_config_care_request.htm&release=264.0.0&type=5)**  
    Create care request configuration records for different types of care requests such as PreAuthorization, Admission, Drug Request or Service Request. Associate each configuration with a record type.
- **[Customize Case and Care Request Pages for Utilization Management](https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_request_LEX_page.htm&release=264.0.0&type=5)**  
    Use the Lightning App Builder to design the Case and Care Request pages for users to handle care requests.
- **[Omnistudio Components for the Payer Authorization Request Process](https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_os_components.htm&release=264.0.0&type=5)**  
    Utilization Management is built using a predefined suite of Omnistudio components, which combine to provide a smooth, guided user interaction that empowers users in your payer organization to easily handle the complex authorization process.
- **[Configure Action Buttons for Processing Authorization Request Reviews](https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_action_buttons.htm&release=264.0.0&type=5)**  
    Help your users to launch Omniscripts and handle authorization requests in an efficient and timely manner by adding Flexcard-based action buttons to the Case record page or the Home page in the Utilization Management for Payers app. Conditionalize the visibility of the buttons based on the case status, case substatus, and request type.
- **[Manage Rules for Automating Authorization Request Workflows](https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_manage_rules.htm&release=264.0.0&type=5)**  
    Use Business Rules Engine components and features to speed up and streamline approval processes, simplify complex lookups, and automate business decisions in your authorization request workflows.
- **[Customize the Predefined Authorization Process](https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_customize_process.htm&release=264.0.0&type=5)**  
    Provide additional flexibility for your users by customizing the predefined Omnistudio components and workflow rules. With these customizations, you can speed up process management and automation, and implement a simplified, time-saving solution to meet your organization's requirements.
- **[Set Up Peer-to-Peer Scheduling for Authorization Request Reviews](https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_peer_review_setup.htm&release=264.0.0&type=5)**  
    Help your users to schedule and conduct timely peer-to-peer reviews with healthcare providers to discuss the actual or potential reason for denial of an authorization request.
- **[Create Custom Report Types and Custom Reports for Utilization Management](https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_reports.htm&release=264.0.0&type=5)**  
    Set up a custom report type and custom report so that your users can view and analyze data related to their authorization requests.
- **[Set Up Timeline Parameters for Tracking Authorization Reviews](https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_milestones.htm&release=264.0.0&type=5)**  
    Define milestone trackers to give your users a complete view of upcoming and completed milestones, and display countdowns for active and overdue milestones. Your users can use these trackers to review authorization requests within specific timelines.
- **[Automate Case Routing with Omni-Channel](https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_routing.htm&release=264.0.0&type=5)**  
    Speed up and streamline the authorization approval process by automating workflows with routing configurations. Use Omni-Channel to quickly route cases to the correct users so that they can review authorization requests on time.
- **[Experience Cloud Site for Utilization Management](https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_site_prereq.htm&release=264.0.0&type=5)**  
    Build and set up an Experience site to enable your site users to handle authorization requests.
- **[Set Up Prior Authorization Request Deduplication](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_prior_auth_request_deduplication_setup.htm&release=264.0.0&type=5)**  
    Help your users manage prior authorization requests by maintaining clean and accurate data. To resolve prior authorization request case records, turn on Deduplication of Prior Authorization Requests in Setup. Unify your data across systems by enabling Data 360. Then, deploy the required data kits and configure the Identify and Resolve Duplicate Prior Authorization Requests flow. Finally, embed the flow on the case record page.
- **[Set Up Automatic Approval of Prior Authorization Requests](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_autoapprove_prior_auth_requests_setup.htm&release=264.0.0&type=5)**  
    To enable instant approval of qualifying prior authorization requests, turn on the Automatic Approval of Prior Authorization Requests setting. Then, clone and configure the Automatically Approve Prior Authorization Requests flow.