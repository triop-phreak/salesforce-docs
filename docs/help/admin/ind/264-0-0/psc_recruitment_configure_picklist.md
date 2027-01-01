---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a726899ea7a1a8db4ed2a5dd29b9337a91c8ba1c0e4b7ec1e42cb0b30bbebbc8
title: Configure Picklist Values for Talent Recruitment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_configure_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_configure_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a60a187486a0204f3734eefb209137e722aab0bbd3eff10b3d359064c23535ec
description: Some picklist fields on the Talent Recruitment Management objects don’t have predefined values. Review the fields with your recruitment team and add the required values.
products:
  - Public Sector
release: "264"
---
# Configure Picklist Values for Talent Recruitment Management

Some picklist fields on the Talent Recruitment Management objects don’t have predefined values. Review the fields with your recruitment team and add the required values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50386e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e60 ">To create picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Add picklist values for these fields:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50386e99">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50386e102">field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50386e105">example values</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e99 ">Application Form</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Stage</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Screened</p>
              <p>Evaluation</p>
              <p>Employment Offer</p>
              <p style="margin-bottom:0;">Closed</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e99 ">Application Form Evaluation</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Decision</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Approve</p>
              <p style="margin-bottom:0;">Reject</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e99 ">Competency</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Category</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Communication</p>
              <p>Leadership</p>
              <p style="margin-bottom:0;">Technical</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d50386e99 ">Employment</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Employment Type</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Contractors</p>
              <p>Civilian Employee</p>
              <p style="margin-bottom:0;">Military Employee</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Schedule Type</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Full-time</p>
              <p style="margin-bottom:0;">Part-time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Status</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Active</p>
              <p>Resigned</p>
              <p style="margin-bottom:0;">Terminated</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e99 ">Employment Offer</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Type</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Tentative</p>
              <p style="margin-bottom:0;">Final</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e99 ">Job Position Qualification</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Proficiency Level</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Beginner</p>
              <p>Intermediate</p>
              <p>Advanced</p>
              <p style="margin-bottom:0;">Expert</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e99 ">Occupation</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Status</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Active</p>
              <p style="margin-bottom:0;">Inactive</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e99 ">Occupation Group</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Status</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Active</p>
              <p style="margin-bottom:0;">Inactive</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d50386e99 ">Party Profile</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Gender</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Male</p>
              <p>Female</p>
              <p>Nonbinary</p>
              <p style="margin-bottom:0;">Decline to Specify</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Primary Identification</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">Birth Certificate</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Type</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Driving License</p>
              <p>Government ID</p>
              <p style="margin-bottom:0;">Passport</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d50386e99 ">Person Competency</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Proficiency Level</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Beginner</p>
              <p>Intermediate</p>
              <p>Advanced</p>
              <p style="margin-bottom:0;">Expert</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Verifiaction Status</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Pending Verification</p>
              <p>Under Review</p>
              <p>Partially Verified</p>
              <p>Verified</p>
              <p style="margin-bottom:0;">Rejected</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e99 ">Person Education</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Education Level</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>High School</p>
              <p>Bachelor's Degree</p>
              <p>Master's Degree</p>
              <p style="margin-bottom:0;">Professional Certificate</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d50386e99 ">Position</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Schedule Type</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Full-time</p>
              <p style="margin-bottom:0;">Part-time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Sensitivity</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Non-sensitive (NS)/Low Risk</p>
              <p>Noncritical-Sensitive (NCS)/Moderate </p>
              <p>Risk Critical-Sensitive (CS)/High Risk</p>
              <p style="margin-bottom:0;">Special-Sensitive (SS)/High Risk</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Status</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Active</p>
              <p style="margin-bottom:0;">Inactive</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Type</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Permanent</p>
              <p>Temporary</p>
              <p style="margin-bottom:0;">Intern</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e99 ">Position Qualification</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Proficiency Level</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Beginner</p>
              <p>Intermediate</p>
              <p>Advanced</p>
              <p style="margin-bottom:0;">Expert</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d50386e99 ">Recruitment Posting</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Candidate Source Key</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Career Site</p>
              <p style="margin-bottom:0;">External Portal</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Status</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Active</p>
              <p>Draft</p>
              <p>Inactive</p>
              <p style="margin-bottom:0;">Waiting for Approval</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d50386e99 ">Recruitment Content Section</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Language</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>English</p>
              <p style="margin-bottom:0;">Espanol</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Status</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Active</p>
              <p style="margin-bottom:0;">Inactive</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Type</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Overview</p>
              <p>Summary</p>
              <p style="margin-bottom:0;">Duties</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d50386e99 ">Recruitment Requisition</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Default Posting Language</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>English</p>
              <p style="margin-bottom:0;">Espanol</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Vacancy Type</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Full-time</p>
              <p style="margin-bottom:0;">Part-time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d50386e99 ">Vetting Evaluation</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Outcome</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Approved</p>
              <p>Conditionally Approved</p>
              <p>Flagged for Review</p>
              <p>Pending</p>
              <p style="margin-bottom:0;">Rejected</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e102 ">Status</td>

            <td data-label="example values" class="slds-cell-wrap" style="vertical-align:top;" headers="d50386e105 ">
              <p>Not Started</p>
              <p>In Progress</p>
              <p style="margin-bottom:0;">Complete</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for an object, go to **Fields & Relationships**.
2. Select the picklist field that you want to update.
3. Select the record of the applicant to be assessed.
4. In the Values section, click **New**.
5. In the text box, on separate lines, enter the values that you want to add.
6. Save your changes.

#### See Also

- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&type=5&language=en_US)