---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a33f5177b3f744998bf35828d70d5d92c3c2ac100ea9e4e91a798ebdb254e700
title: Automate the Application Review Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_automate_the_application_review_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_automate_the_application_review_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8067e6e8f0414f312fb5bc5f366d48be999997870d7d21e4425c99dfba050d4
description: Use flows to automatically move an individual application through the review process.
products:
  - Education
release: "264"
---
# Automate the Application Review Process

Use flows to automatically move an individual application through the review process.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To automate the application review process: | Education Cloud Full Access |

To automatically assign the individual application record to the person who's responsible for the next part of the review process, use these flow templates.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122745e117">Flow Template</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122745e120">What Does It Do?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Flow Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e117 ">Admissions: Initiate Application Reviews</td>

            <td data-label="What Does It Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e120 ">Invokes the Create and Assign Application Reviews Sub-Flow when the status of an individual application record is set to In Review.
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e117 ">Admissions: Review Application</td>

            <td data-label="What Does It Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e120 ">Retrieves the user's application review and rubric related to the individual
              application being viewed. Shows the user screens for completing the rubric and review. </td>

          </tr>
          <tr class="">
            <td data-label="Flow Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e117 ">Application Intake</td>

            <td data-label="What Does It Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e120 ">
              <p>Updates the status of an individual
                application from Processing to In Review.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> To start the automation process,
                    the Intake Screen element of this flow requires that you manually
                    mark the application as Ready for Review.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e117 ">Application Review</td>

            <td data-label="What Does It Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e120 ">Updates the status of an individual application from In Review to Ready for
              Decision when all reviews are complete.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e117 ">Application Decision</td>

            <td data-label="What Does It Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e120 ">Updates the status of an individual
              application from Ready for Decision to Application Decision if the
              Application Decision field has a value.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e117 ">Application Decision Creation</td>

            <td data-label="What Does It Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e120 ">Creates an application decision record for an
              individual application, and assigns it to the decision queue if the
              status of an individual application is set to Ready for
              Decision.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e117 ">Application Review Creation Sub-Flow</td>

            <td data-label="What Does It Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e120 ">Assigns three application review records to a preconfigured queue. The
              Application Auto-Admit flow uses this subflow.</td>

          </tr>
          <tr class="">
            <td data-label="Flow Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e117 ">Application Auto-Admit</td>

            <td data-label="What Does It Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e120 ">
              <p>Automatically issues an Admit decision under
                these conditions:</p>
              <ul>
                <li>
                  <p>The status of an individual application is
                    set to In Review.</p>
                </li>
                <li>
                  <p>The Primary Citizenship field on the
                    applicant's Contact Profile record is set to United
                    States.</p>
                </li>
                <li>
                  <p>All GPA records of the applicant on the
                    Person Education object are above 75% of the grade scale.
                  </p>
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e117 ">Create and Assign Application Reviews</td>

            <td data-label="What Does It Do?" class="slds-cell-wrap" style="vertical-align:top;" headers="d122745e120 ">Assigns application review records to the queue specified on Action Plan Template Assignment records. The Admissions: Initiate Application Reviews Flow uses this subflow.</td>

          </tr>
        </tbody>
      </table>

- **[Get Ready to Use Application Review Flows](https://help.salesforce.com/s/articleView?id=sfdo.ec_automate_the_application_review_process.htm&release=264.0.0&type=5)**  
    Complete these steps before you use the application review flows.

## Get Ready to Use Application Review Flows

Complete these steps before you use the application review flows.

### Create Queues for Application Review and Application Decision Creation

The flows Application Review Creation Sub-Flow and Application Decision Creation require that you set up queues for each part of the process. Be sure that you include the following queue names for their respective flows. See [Create Queues](https://help.salesforce.com/s/articleview?id=service.setting_up_queues.htm&type=5).

 
| Flow | Queue Name |
| --- | --- |
| Application Review Creation Sub-Flow | Application\_Reviews |
| Application Decision Creation | Application\_Decisions |

### Copy and Activate a Flow

Because they're templates, you must make a copy of the flows before you use them, and then activate the flows.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Choose a flow template.
3. Click **Save As**.
4. Enter a label, API name, and an optional description for your flow.
5. Save your changes.
6. Click **Activate**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important To prevent data problems, activate either Application Review Creation or Application Auto-Admit, but not both.