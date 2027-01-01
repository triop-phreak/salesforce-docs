---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a350545ea24540452a7d0960f4e5d815a358bdd1059c54d4d3b79964c82962b
title: Create a Case Referral Intake by Using a Guided Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_case_referral_intake_flows_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_case_referral_intake_flows_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c60f754600e35caa93e6acd0ce1cb6445cc7c42e3d9da01dfe929686e351cdf
description: Use a guided flow to receive, process, and assess requests from individuals and organizations for referrals to services, programs, and providers.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Create a Case Referral Intake by Using a Guided Flow

Use a guided flow to receive, process, and assess requests from individuals and organizations for referrals to services, programs, and providers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_case_referral_intake_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Case Referral Intake. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7619e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7619e64 ">To create a referral by using the case referral intake guided flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7619e64 ">
              <p>Case Referral AND Industries Assessment AND OmniStudio User permission sets</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access AND OmniStudio User permission sets</p>
            </td>

          </tr>
        </tbody>
      </table>

Use the case referral intake guided flow to efficiently process requests to connect individuals with support services and social and educational programs. Quickly capture referrer and client details, complete assessment questions, and attach supporting documents so that you can give all of the necessary information to the service provider when you make the referral.

1. From the App Launcher, find and select **Referrals**.
2. Click **New Guided Intake**.
3. Specify the referral intake details.
    1. Enter a brief description of the referral as the title.
    2. Select the origin of the referral request as the source.
    3. Select a category and a priority.
    4. Select a status and a result category.
    5. Select **Self or Someone Else** as the referred person.
    6. In Referrer Details, search for and select an account or contact, or enter a referrer name and contact information.
    7. In Client Details, search for and select an account, or enter a client name and contact information.
    8. To ask additional assessment questions, select **Add Other Documents and Assessments**, and then select an assessment type.
4. Click **Next**.
    
    If you selected Add Other Documents and Assessments and an assessment type, these steps appear: Upload Documents, Assessment, and Review Assessments.
5. On the Upload Documents page, attach a photo ID, proof of address, or any other supporting document. To request supporting documents, enter an email address, a subject, and a message body. Then, click **Send a Request**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
    
    Note After you upload a document, you can’t go to the previous step and deselect Add Other Documents and Assessments. To deselect Add Other Documents and Assessments, first remove any uploaded documents.
6. Click **Next**.
7. Complete the assessment questions, and then click **Next**.
8. Review the assessments, and then click **Next**.
9. Click **Done**.

The flow creates a referral record with the attached supporting documents, an Interaction Summary for the referral, and related assessment records.