---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02685109e0a32464ef7f0c4f01c85dbd76742b1e56ab61cadb0ab71f6e0b3364
title: Create Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_create_application.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_create_application.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e75101903eace22c5663a1d7d1e307ab0208436fc237b902c5954770a894f619
description: The Create Application flow automates how the application initially starts for your grantseeker. This involves retrieving information about the Funding Program and user’s Contact information, autofilling fields on the application, and creating the application record. Without this flow, a grantseeker can’t apply for a Funding Request without making permission updates to the Grantseeker Plus Login profile.
products:
  - Nonprofit
release: "264"
---
# Create Application

The Create Application flow automates how the application initially starts for your grantseeker. This involves retrieving information about the Funding Program and user’s Contact information, autofilling fields on the application, and creating the application record. Without this flow, a grantseeker can’t apply for a Funding Request without making permission updates to the Grantseeker Plus Login profile.

![Overview of the Create Application flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/create_application.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6794e45">Flow Element</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6794e48">Action</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e45 ">1. Start</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e48 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e45 ">2. Decision: Is Guest User?</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e48 ">Checks if the user is a guest user or site user.</td>

        </tr>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e45 ">3. Get Records: Query Funding Program</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e48 ">Searches for and stores the Funding Program record to use in the Decision step.</td>

        </tr>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e45 ">4. Decision: Is Funding Program Active?</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e48 ">Checks if the Funding Program is active. If it’s not active, an error occurs.</td>

        </tr>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e45 ">5. Get Records: Query Community User's Contact</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e48 ">Searches for the user’s Contact information.</td>

        </tr>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e45 ">6. Screen: Fill Out Application</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e48 ">
            <p>Interface for the user to fill out the application.</p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The default fields a user can update are Requested Amount and Requested For. You can add additional fields or components such as the <a href="https://help.salesforce.com/s/articleView?id=sfdo.gm_custom_managed_components.htm&amp;release=264.0.0&amp;type=5" title="Learn about the custom components included in Grants Management.">Custom Managed Components</a>.</div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e45 ">7. Assignment: Autocomplete Application</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e48 ">
            <p>Autofills several fields on the application, including:</p>
            <ul>
              <li>
                <p>Application Date</p>
              </li>

              <li>
                <p>Applying Contact</p>
              </li>

              <li>
                <p>Funding Program</p>
              </li>

              <li>
                <p>Funding Request Name</p>
              </li>

              <li>
                <p>Requested Amount</p>
              </li>

              <li>
                <p>Requested For</p>
              </li>

              <li>
                <p>Status: In Progress</p>
              </li>

              <li>
                <p>Applying Employee</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e45 ">8. Create Records: Create Application</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e48 ">Creates the application. This creates a new Funding Request record.</td>

        </tr>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e45 ">9. Screen: Thank You</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e48 ">Presents a confirmation message thanking the user.</td>

        </tr>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e45 ">10. Screen: Application File</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e48 ">Allows the user to upload files to their application.</td>

        </tr>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e45 ">11. Screen: Navigate to the New Application</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e48 ">Redirects the user to the newly created application page.</td>

        </tr>
      </tbody>
    </table>