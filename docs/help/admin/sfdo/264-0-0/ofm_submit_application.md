---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7b3bea3c4c6dee60ba82cd644367e62c53006bba0075efe8d656f0e615a8bcb
title: Submit Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ofm_submit_application.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ofm_submit_application.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2644216bd2d380c8b56f3b465e095d81bd0af792aa4a60524afece675cd83ca2
description: The Submit Application flow automates how an application is submitted to an organization. The flow retrieves the application record, makes sure the user is both a site user and owner of the application, and updates the application before it is submitted. Without this flow, the application can’t be submitted to your organization for review.
products:
  - Nonprofit
release: "264"
---
# Submit Application

The Submit Application flow automates how an application is submitted to an organization. The flow retrieves the application record, makes sure the user is both a site user and owner of the application, and updates the application before it is submitted. Without this flow, the application can’t be submitted to your organization for review.

![Overview of the Submit Application flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/outbound_funds_module/images/submitapplicationflowofm.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12970e52">Flow Element</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12970e55">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e52 ">1. Start</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e55 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e52 ">2. Get Records: Application</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e55 ">Retrieves the application (Funding Request) record. If no application exists, an error occurs.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e52 ">3. Decision: Is Submittable?</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e55 ">Checks if the user is a site user and the owner of the application. If both are true, the user is directed to the next step.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e52 ">4. Screen: Confirm User Wants to Submit</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e55 ">Presents the user a message confirming they want to submit the application. </td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e52 ">5. Get Records: Community User Contact</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e55 ">Retrieves the user’s Contact information.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e52 ">6. Assignment: Change Application Owner and Status</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e55 ">
              <p>Updates fields on the application (Funding Request), including:</p>
              <ul>
                <li>
                  <p>The Funding Request Owner updates with the site user’s Contact information</p>
                </li>

                <li>
                  <p>The Funding Request Status changes to Submitted</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e52 ">7. Update Records: Update Application</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e55 ">Updates the application.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e52 ">8. Screen: Submit Success</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d12970e55 ">Presents a confirmation message that the application is submitted.</td>

          </tr>
        </tbody>
      </table>