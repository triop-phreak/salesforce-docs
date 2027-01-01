---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0278e603c8fad906d0e28bd633062e5534e676a138aca0578cfefc24126f4450
title: "Grants Management: Application Form Launcher (Sample)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_multi_section_app_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_multi_section_app_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02ebccc193ec2f050157ccd7787ad56dfeb7a4cef50783101b2c24426b0b5c36
description: Learn what's included in the flow that launches a multi-section application in your portal.
products:
  - Nonprofit
release: "264"
---
# Grants Management: Application Form Launcher (Sample)

Learn what's included in the flow that launches a multi-section application in your portal.

Use the Grants Management: Application Form Launcher (Sample) flow to create a new application or gather information about an existing application, and then continue the Grants Management: Multi-Section Application Form (Sample) flow.

![Overview of the Grants Management: Application Form Launcher (Sample) flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/grants_management/images/application_launcher_flow.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8073e52">Flow Element</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8073e55">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e52 ">1. Start</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e55 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e52 ">2. Decision: Is the User Logged In?</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e55 ">Checks if the grantseeker is logged in to the grantee portal. </td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e52 ">3. Screen: Login or Register</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e55 ">Prompts the grantseeker to log in or register for an account as appropriate.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e52 ">4. Get Records: Get Funding Program</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e55 ">Searches for the Funding Program that the grantseeker is applying to.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e52 ">5. Decision: Is Funding Program Found?</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e55 ">Determines if a Funding Program was found. </td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e52 ">6. Get Records: Get User’s Contact Record </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e55 ">
              <p style="margin-bottom:0;">Searches for and finds the User's Contact record, then shows information about the grantseeker's organization as long as the Contact isn't related to the grantee portal’s self-registration Account.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e52 ">7. Screen: Confirm User and Organization Information</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e55 ">Shows a screen that lets the grantseeker confirm their User and organization information.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e52 ">8. Assignment: Build New Funding Request</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e55 ">Creates a new Funding Request record and sets its Status to In Progress.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e52 ">9a. Create Records: Create New Funding Request</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e55 ">Creates the new Funding Request record.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e52 ">9b. Error Notification: Screen</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e55 ">If there's a problem creating the Funding Request, the applicant sees an error message.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e52 ">10. Screen: Navigate to Application</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e55 ">Navigates the grantseeker to the new Funding Request record. This relaunches the flow from the start to show the application.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e52 ">11. Get Records: Get Funding Request</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e55 ">Searches for and finds the Funding Request.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e52 ">12. Decision: Funding Request Found?</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e55 ">
              <p style="margin-bottom:0;">Determines if a Funding Request is found.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e52 ">13. Assignment: Assign output Funding Request</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e55 ">Assigns the Funding Request found in step 11 as the output variable that's used in the Grants Management: Multi-Section Application Form (Sample) flow.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e52 ">14. Screen: Funding Request not found error</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8073e55 ">If a Funding Request isn't found, the grantseeker sees an error message.</td>

          </tr>
        </tbody>
      </table>