---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57f769f28f4fc15c3bbe76acc9c7322b61c838dec2549c39bd466539a97c476d
title: Review Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_review_applications.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_review_applications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33371ff4396dc65a895b6efa30ac360b9d645f66bb666beaef0b96591dea05fe
description: When an applicant submits an application to your institution, the person who processes applications checks that the applicant provided all of the required information. With all of the information in place, the application is ready for review.
products:
  - Education
release: "264"
---
# Review Applications

When an applicant submits an application to your institution, the person who processes applications checks that the applicant provided all of the required information. With all of the information in place, the application is ready for review.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90193e40">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90193e43">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90193e40 ">To review applications:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d90193e43 ">
              <p>Education Cloud Full Access </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Limited Access</p>
            </td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

To open an application for review, use either the Admissions Console or Reviewer Console as your starting point. From here, you'll find applications that are assigned to you and you can familiarize yourself with the application. See [Understand the Admissions and Reviewer Consoles](https://help.salesforce.com/s/articleView?id=sfdo.ec_understand_the_admissions_and_reviewer_consoles.htm&release=264.0.0&type=5 "The Admissions and Reviewer Consoles give admissions officers and application reviewers a central place to focus on application reviews, see critical tasks, and take important next steps.").

- **[Get Oriented with the Review Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_review_applications.htm&release=264.0.0&type=5)**  
    The review page neatly organizes application materials for your review.
- **[Assess the Status of Requirements](https://help.salesforce.com/s/articleView?id=sfdo.ec_review_applications.htm&release=264.0.0&type=5)**  
    The navigation section of the individual application has different icons based on the status of each requirement.
- **[Review Documents and Data](https://help.salesforce.com/s/articleView?id=sfdo.ec_review_applications.htm&release=264.0.0&type=5)**  
    Review items that an applicant submits to your institution, including transcripts, letters of recommendation, and more.
- **[Submit Your Recommendation](https://help.salesforce.com/s/articleView?id=sfdo.ec_review_applications.htm&release=264.0.0&type=5)**  
    Make a recommendation for an individual application to admit or deny the applicant.
- **[Considerations for Reviewing Applications](https://help.salesforce.com/s/articleView?id=sfdo.ec_review_applications.htm&release=264.0.0&type=5)**  
    Prepare your org and users for the application review process.

## Get Oriented with the Review Page

The review page neatly organizes application materials for your review.

![Application Review page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_individual_application_2.png)

- See the overall progress in the navigation region. Each item shows a status icon (1).
- Click a requirement in the navigation region to see the requirement in a single scrollable view. PDFs display in a built-in viewer with tools like focus, zoom, and page rotation. Applicant-provided data, like their birthdate or other questions they answered, appear in line with documents (2).
- See application reviews that are currently assigned to you (3).
- Enter comments and submit your recommendation (4).

See Also:

- [Set Up the Reviewer Console](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_reviewer_console.htm&language=en_US)

## Assess the Status of Requirements

The navigation section of the individual application has different icons based on the status of each requirement.

Here's how the requirement statuses map to the icons.

    
| Icon | Checklist Status | Item Is A File | Item Is Data | Requirement Heading |
| --- | --- | --- | --- | --- |
| ![Ready for Processing icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/readyforprocessingicon.png) | Ready for Processing | A file is attached and the status is set to Not Verified. | The status is Not Verified, but hasn't been marked as Accepted, Rejected, or Waived yet. | If at least one requirement is pending, the rollup heading is pending. |
| ![Completed icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/completedicon.png) | Completed | A file is attached and the status set to Accepted or Waived. | The status is Accepted or Waived | All requirements in this area are completed. |
| ![Rejected icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/rejectedicon.png) | Rejected | A file is attached and the status is set to Rejected. | The status is set to Rejected. | Not applicable. |

## Review Documents and Data

Review items that an applicant submits to your institution, including transcripts, letters of recommendation, and more.

To open a document in a preview window, click the name of a checklist item and then click the preview image. After you review the document, close the preview window. Some information, such as test scores, don't open in a separate preview window. You review the information in the application record.

## Submit Your Recommendation

Make a recommendation for an individual application to admit or deny the applicant.

1. From the Recruitment & Admissions app, open an individual application record.
    
    The Admissions: Review Application component displays the rubric configured for the selected application.
2. Select a rating for each criteria.
3. Click **Next**.
    
    The review score that's calculated by the ratings that you provided is shown.
4. Select an option for the application recommendation.
    
    - **Pending**
    - **Admit**
    - **Admit with Conditions**
    - **Deny**
5. In Comments, enter any other relevant information.
6. Click **Submit**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important After you submit your recommendation, you can no longer change it, and can only view its contents.

## Considerations for Reviewing Applications

Prepare your org and users for the application review process.

- When reviewers submit their admissions recommendation, the Review End Date is automatically entered. They can't edit this date unless they have special permissions.
- The Salesforce administrator configures the record actions for the application review page. These actions include, Edit, Change Owner, and Delete. Some of these actions require special permissions. Talk to your admissions team about what action you can take on the review page.