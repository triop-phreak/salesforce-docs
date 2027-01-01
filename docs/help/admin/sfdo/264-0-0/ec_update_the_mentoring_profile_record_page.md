---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d0bce307b761421490f777bde0b22866f4b5e69ced25d9d5bc6c6becfcbbe5d
title: Update the Mentoring Profile Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_update_the_mentoring_profile_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_update_the_mentoring_profile_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 533e54d998c246bfc4853126ff18ed028f00656f40446322b76e269100b98cad
description: Create and add fields to the mentoring profile record page that you want to use to compare and match mentors with a mentee.
products:
  - Education
release: "264"
---
# Update the Mentoring Profile Record Page

Create and add fields to the mentoring profile record page that you want to use to compare and match mentors with a mentee.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49017e36">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49017e39">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49017e36 ">To update the mentoring profile record page:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d49017e39 ">
            <p>Education Cloud Full Access</p>
            <p>AND</p>
            <p>View Setup &amp; Configuration</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Customize Application</p>
          </td>

        </tr>
      </tbody>
    </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

![Screenshot showing the mentoring profile card for a mentee](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_mentoring_profile.png)

Here are examples of fields that you can use to match a mentor with a mentee.

- Industry or field of study
- Channel (virtual or in person)
- Days Available
- Times Available
- Skills
- Location

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Mentoring profile doesn't support Lookup Relationship, Master-Detail Relationship, and System fields to compare Mentoring participants.

## Create a Flow to Create Mentoring Profile Records

Build a record-triggered flow to automatically create Mentoring Profile records when mentors and mentees complete an assessment.

![Screenshot showing the elements of a flow used to update and create mentoring profile records](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_mentoring_profile_flow.png)

## Flow Element Details

See Also:

 
| Flow Element | What Does It Do? |
| --- | --- |
| Start | Flow is initiated when assessment question responses are created. |
| Get Records: Get Assessment Question Responses Records | Finds the assessment question response records where the ParentAssessmentId lookup field is equal to the ID of the parent assessment record. |
| Loop: For each Assessment Question Response | Loop through child assessment question responses. |
| Assignment: Set Common Fields | Sets the fields to be mapped to the mentoring profile record. |
| Get Records: Get Program Enrollment | Gets the program enrollment record associated with the assessment to determine if a mentoring profile for a mentee is needed. |
| Get Records: Get Provider Offering | Gets the provider offering record associated with the assessment to determine if a mentoring profile for a mentor is needed. |
| Decision: Mentor or Mentee Mentoring Profile? | Determines whether the mentoring profile record to create is for a mentor or mentee. |
| Assignment: Set Mentor Fields | Sets the fields on the mentoring profile record for a mentor. |
| Assignment: Set Mentee Fields | Sets the fields on the mentoring profile record for a mentee. |
| Get Records: Get Existing Mentoring Profile | Gets the existing mentoring records associated with the program enrollment and provider offering records. |
| Decision: Create or Update Mentoring Profile | Determines if there are mentoring profile records associated with the program enrollment or provider offering records associated with the assessment record that launched the flow. |
| Create Records: Create Mentoring Profile | Creates the mentoring profile records in the collection with field values assigned from the assessment question response records mapped fields. |
| Assignment: Assign Mentoring Profile ID | Assigns the mentoring profile ID, if it exists, to prepare the record for update. |
| Update Records: Update Mentoring Profile | Updates the mentoring profile records in the collection with field values assigned from the assessment question response records mapped fields. |

- [Create Custom Fields](https://help.salesforce.com/s/articleview?id=platform.adding_fields.htm&type=5)
- [Compare and Select Mentors by Using a Screen Flow](https://help.salesforce.com/s/articleView?id=sfdo.ec_compare_and_assign_mentors_using_a_screen_flow.htm&release=264.0.0&type=5 "Use a screen flow to compare a mentee with potential mentors, and then assign a mentor to the mentee. Use the fields on the Mentoring participants' mentoring profile record to identify a match.")
- [Flow Builder](https://help.salesforce.com/s/articleview?id=platform.flow.htm&type=5)