---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7d6c43c8bce8621eb23ccc6542bfc2ceb46aeccb633b70b5bd8db4903da2dc8
title: Create a Case Related to a Public Complaint
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_complaints_incidents_create_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_create_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03fd27be7fc5e3d3da7ee4814aac97e620b3861d086d0f94ca827606a468a6ac
description: Use a guided flow to create a case that you can use to investigate a health, safety, behavior, or well-being incident or concern reported by a member of your community.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Create a Case Related to a Public Complaint

Use a guided flow to create a case that you can use to investigate a health, safety, behavior, or well-being incident or concern reported by a member of your community.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Complaint Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11649e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11649e64 ">To create a case from a public complaint by using the guided flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11649e64 ">
              <p>Complaints Management Access AND Industries Assessment AND Omnistudio User
                permission sets</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access AND Omnistudio User permission sets</p>
            </td>

          </tr>
        </tbody>
      </table>

When you receive a public complaint about an issue or concern that requires investigation, create a case for it. Use the case to conduct an assessment, and when the assessment concludes, create a care plan for the case with actionable tasks to help the individual.

1. On a public complaint record, in the highlights panel, click **Create Case**.
2. Specify the case details.
    1. In Subject, enter a high-level summary of the case.
    2. Select a type, priority, and status.
    3. In Origin, select how the reporter initiated contact with your agency or organization: Phone, Email, or Web.
    4. In Description, enter additional details about the case.
3. Click **Next**.
    
    The Case Participants page lists the participants who are already added to the public complaint.
4. To add participants to the case, search for and add existing contacts or person accounts by first name, last name, or city. Or, create contacts or person accounts.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
    
    Note Person accounts were not built to work with Nonprofit Success Pack and therefore, are not supported for use with NPSP. If Person Accounts are not already enabled in your org, don't enable them. Once you turn on Person Accounts in your organization, you can't turn the feature off. See NPSP and Person Accounts in [NPSP FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_faq.htm&language=en_US).
5. Save your work.