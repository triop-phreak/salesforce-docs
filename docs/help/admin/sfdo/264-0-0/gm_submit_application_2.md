---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cf376b8fcef8da1dc26a45df41ddaad0aa42aa3a723f92d72e7a72464264d77
title: Submit Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_submit_application_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_submit_application_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43245bbdb5f97c825705c1260b4bd41d38e6455036aced36b3dce1f21a22ea64
description: Learn what's included in the flow that automates submitting an application.
products:
  - Nonprofit
release: "264"
---
# Submit Application

Learn what's included in the flow that automates submitting an application.

The Submit Application flow automates how a grantseeker’s application is submitted to an organization. The flow retrieves the application record, makes sure the user is both a site user and owner of the application, and updates the application before it is submitted. Without this flow, the grantseeker’s application can’t be submitted to your organization for review.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4573e39">Flow Element</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4573e42">Action</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e39 ">1. Start</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e42 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e39 ">2. Get Records: Application</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e42 ">Retrieves the application (Funding Request) record. If no application exists, an error occurs.</td>

        </tr>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e39 ">3. Decision: Is Submittable?</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e42 ">Checks if the user is a site user and the owner of the application. If both are true, the user is directed to the next step.</td>

        </tr>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e39 ">4. Screen: Confirm User Wants to Submit</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e42 ">Presents the user a message confirming they want to submit the application. </td>

        </tr>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e39 ">5. Get Records: Community User Contact</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e42 ">Retrieves the user’s Contact information.</td>

        </tr>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e39 ">6. Assignment: Change Application Owner and Status</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e42 ">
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
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e39 ">7. Update Records: Update Application</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e42 ">Updates the application.</td>

        </tr>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e39 ">8. Email Alert</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e42 ">Sends an email to the grantseeker that the application is submitted.</td>

        </tr>
        <tr class="">
          <td data-label="Flow Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e39 ">9. Screen: Submit Success</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d4573e42 ">Presents a confirmation message that the application is submitted.</td>

        </tr>
      </tbody>
    </table>

![Overview of the Submit Application flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/grants_management/images/submit_application.jpg)