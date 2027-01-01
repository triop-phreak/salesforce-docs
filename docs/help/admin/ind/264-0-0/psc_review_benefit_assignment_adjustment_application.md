---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5aa6fa619bd057fabd4e8f701064e0edcb4c1cf557d5fe756b3620a8b614d29f
title: Process Benefit Assignment Adjustment Applications by Using a Guided Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_review_benefit_assignment_adjustment_application.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_review_benefit_assignment_adjustment_application.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afb8df5a3063d19897fc12d4181b5b03375f0a21839b11b3adf84c58b0c492ef
description: Check the changes reported. View benefit assignment details and adjust the benefit amount to match the change in circumstances.
products:
  - Public Sector
release: "264"
---
# Process Benefit Assignment Adjustment Applications by Using a Guided Flow

Check the changes reported. View benefit assignment details and adjust the benefit amount to match the change in circumstances.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104617e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104617e63 ">To use the benefit application review guided flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104617e63 ">
              <p>OmniStudio User</p>
              <p>AND</p>
              <p>Rules Engine Runtime</p>
              <p>AND</p>
              <p>Program and Benefit Management Access</p>
              <p>AND</p>
              <p>Dynamic Assessments Access</p>
              <p>AND</p>
              <p>Document Checklist</p>
              <p>AND</p>
              <p>Decision Explainer Service Access</p>
              <p>AND</p>
              <p>Group Membership</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Case Referral</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104617e63 ">To create interaction summaries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104617e63 ">
              <p style="margin-bottom:0;">Interaction Summary</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Individual Applications**, and then select a benefit assignment adjustment application whose Application Status is In Review.
    
    The benefit application guided flow appears in the Review Application section of the page.
2. Under Application Summary, see the types of changes reported, the number of members in the applicant’s household, and the change in their household income.
3. (Optional) For more information about the participants, click the number of participants.
4. To view the change of circumstances application that led to the creation of this application, under Related Application, click the application ID.
5. Under Benefit Assignment Details, see the benefit assignment name, its associated benefit, the start and end dates, the entitled and approved amounts, and the payment frequency.
6. To modify the benefit amount due to the constituents’ change in circumstances, click **Adjust Benefit**.
    
    The flow populates the constituents’ new entitlement amount for the benefit and the corresponding adjustment amount.
    
    1. Select the start and end dates for the benefit amount adjustment.
    2. To adjust the benefit amount, click **Save**.
        
        The guided flow creates the benefit assignment adjustment.
    3. To update the application status, click **Refresh**.
        
        The guided flow shows information from the benefit assignment adjustment and changes the application status to Approved.
    4. To view the benefit assignment adjustment record page, click the benefit assignment adjustment name. Benefit assignment adjustment names begin with BAA-.