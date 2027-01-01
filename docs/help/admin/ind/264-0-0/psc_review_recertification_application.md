---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff2c4140f31c112ee389a5afc66157ea5c803c2511ae8b3194457eb0cbd26f8e
title: Process Benefit Recertification Applications by Using a Guided Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_review_recertification_application.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_review_recertification_application.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fe5e5352b881444421bb8c8374cd22ea5d5c6c95ad85ed0d4917a12f389fec1
description: Check whether a recertification application is complete and accurate. Correct details based on supporting documentation and, if necessary, return the application for additional information. When the application is complete and you’ve confirmed the details, accept or deny the application. Renew or adjust the amount of benefits that constituents receive to match their benefit eligibility.
products:
  - Public Sector
release: "264"
---
# Process Benefit Recertification Applications by Using a Guided Flow

Check whether a recertification application is complete and accurate. Correct details based on supporting documentation and, if necessary, return the application for additional information. When the application is complete and you’ve confirmed the details, accept or deny the application. Renew or adjust the amount of benefits that constituents receive to match their benefit eligibility.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85785e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85785e63 ">To use the benefit application review guided flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85785e63 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85785e63 ">To create interaction summaries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85785e63 ">Interaction Summary</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Individual Applications**, and then select a recertification application whose Application Status is In Review.
    
    The benefit application guided flow appears in the Review Application section of the page.
2. Under Application Summary, see the types of changes reported, the number of members in the applicant’s household, and the change in their household income.
3. (Optional) For more information about the participants, click the number of participants.
4. To check the completeness and accuracy of the application, click **Review Application**.
    1. Review the household member details. Check whether the members have applied to any benefit programs, and whether anyone is disabled or elderly. If members are added or removed, or their details are updated, confirm that the changes match the details in the supporting documentation.
    2. Review the income details and proof of income. Confirm that the income details in the application match the details in the proof of income.
    3. If you find discrepancies in the application details, contact the application participants. If possible, change the details based on supporting documentation. Capture the details of conversations in an interaction summary.
    4. If you make changes, review the application again to make sure that your changes are saved. Then, to update the application, resubmit it.
        
        Resubmitting the application creates an assessment version that includes your changed responses.
    5. If you don’t make changes, close the tab and return to the individual application record page.
5. If you find missing or incorrect details in the application or require the additional supporting documentation, to return the application to the participants, click **Return Application**.
6. To update the household’s details based on the application data, click **Accept Application**.
    1. Confirm that the application is complete and that you want to save the details.
        
        The guided flow updates the application status to Application Accepted and saves the application data in these objects.
        
         
        | Application Data | Object |
        | --- | --- |
        | Household member’s role in the application, relationship to the primary applicant, and benefit eligibility | Public Application Participant |
        | Household member’s name and date of birth | Person Account |
        | Household member’s income | Party Income |
        | Household member’s disability status and effective start and end dates of any disability | Person Disability |
        | Household member’s citizenship, race, and ethnicity | Contact Profile |
        | Member’s role in the household | Account Contact Relationship |
7. After you accept the application, to renew or adjust the amount of benefits that the constituents receive, click **Adjust Benefit**.
    
    The flow populates the constituents’ entitlement amount for the benefit based on the details of their circumstances and the eligibility criteria, and the corresponding adjustment amount.
    
    1. Select the start and end dates for the benefit amount adjustment.
    2. To adjust the benefit amount, click **Save**.
        
        The guided flow creates the benefit assignment adjustment. A benefit assignment adjustment with a zero adjustment amount renews the benefit assignment for the selected date range.
    3. To update the application status, click **Refresh**.
        
        The guided flow shows information from the benefit assignment adjustment and changes the application status to Approved. The flow also updates the recertification status of the benefit assignment to Recertified.
    4. To view the benefit assignment adjustment record page, click the benefit assignment adjustment name. Benefit assignment adjustment names begin with BAA-.
8. To deny the application, for Application Status, select **Denied**.