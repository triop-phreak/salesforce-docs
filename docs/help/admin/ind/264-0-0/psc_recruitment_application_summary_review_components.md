---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65e68ccec6c0a1413eb915371b6a53c155aa29e3b6a2e407ad4beee2bb0f1201
title: Application Summary and Application Review Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_application_summary_review_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_application_summary_review_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 223f7c9bd6f3b9f9591e65b4d4aee2272a90ed3c8b257afe0273e078e6b3cc96
description: Public Sector includes these Omnistudio components for the application summary and application review panes.
products:
  - Public Sector
release: "264"
---
# Application Summary and Application Review Components

Public Sector includes these Omnistudio components for the application summary and application review panes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Application Summary Components

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.241900647948164%">
          <col style="width:12.419006479481641%">
          <col style="width:27.645788336933048%">
          <col style="width:33.69330453563715%">
        </colgroup>
        <tbody>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Component</strong>
            </td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Type</strong>
            </td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Description</strong>
            </td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Invoked Components</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;" dir="ltr">RecruitmentShowApplicationSummary</p>
            </td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Flexcard</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Shows the summary of a job application.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Omnistudio Data Mapper:</p><a name="psc_recruitment_application_summary_review_components__ul_f5t_wzh_ncc"><!-- --></a>
              <ul id="psc_recruitment_application_summary_review_components__ul_f5t_wzh_ncc">
                <li>RecruitmentGetApplicationSummary</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentGetApplicationSummary</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets the job application details to be included in the application
              summary.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Application Review Components

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.241900647948164%">
          <col style="width:12.419006479481641%">
          <col style="width:27.645788336933048%">
          <col style="width:33.69330453563715%">
        </colgroup>
        <tbody>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Component</strong>
            </td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Type</strong>
            </td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Description</strong>
            </td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Child/Invoked Components</strong>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentShowJobApplicationForReview</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Flexcard</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Shows the job application for the user to review details in various
              sections.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Integration Procedure:</p>
              <ul>
                <li>Recruitment/GetApplicantResume - GetApplicantResume</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentShowApplicantPersonalDetails</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Flexcard</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Shows the personal details provided by an applicant in a job
              application.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Integration Procedure:</p>
              <ul>
                <li>Recruitment/GetApplicantPersonalDetails - GetApplicantPersonalDetails</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentShowApplicantEducation</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Flexcard</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Shows the educational qualifications provided by an applicant in a job
              application.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Omnistudio Flexcard:</p>
              <ul>
                <li>RecruitmentShowApplicantEducationDetails</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentShowApplicantEducationDetails</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Flexcard</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Shows the details provided by an applicant about an educational
              qualification.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Omnistudio Flexcard:</p>
              <ul>
                <li>RecruitmentShowUploadedDocument</li>

              </ul>
              <p dir="ltr">Integration Procedure:</p>
              <ul>
                <li>Recruitment/GetApplicantEducationDetails - GetApplicantEducationDetails</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentShowApplicantWorkExperience</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Flexcard</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Shows the work experience information provided by an applicant in a job
              application.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Omnistudio Flexcard:</p>
              <p style="margin-bottom:0;" dir="ltr">RecruitmentShowApplicantWorkExperienceDetails</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentShowApplicantWorkExperienceDetails</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Flexcard</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Shows the details of a work experience item provided by an applicant in a
              job application.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Integration Procedure:</p>
              <ul>
                <li>Recruitment/GetApplicantEducationDetails - GetApplicantWorkExperienceDetails</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentShowUploadedDocument</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Flexcard</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Shows the document name of an educational qualification uploaded by the
              applicant in a previous session or application.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">RecruitmentShowApplicantCompetency</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Flexcard</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Shows the competency information provided by an applicant in a job
              application.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Omnistudio Flexcard:</p>
              <p style="margin-bottom:0;" dir="ltr">RecruitmentShowApplicantCompetencyDetails</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">RecruitmentShowApplicantCompetencyDetails</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Flexcard</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Shows the details of a competency item provided by an applicant in a job
              application.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Integration Procedure:</p>
              <ul>
                <li>Recruitment/GetApplicantCompetencyDetails - GetApplicantCompetencyDetails</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Recruitment/GetApplicantResume - GetApplicantResume</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Integration Procedure</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets the resume uploaded by the applicant in a job application.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Omnistudio Data Mapper:</p>
              <ul>
                <li>RecruitmentGetContentDocumentsforApplicantEducationalQualification</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Recruitment/GetApplicantPersonalDetails -
              GetApplicantPersonalDetails</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Integration Procedure</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets the personal details provided by a job applicant from the applicant’s
              account, party profile, and party profile address records.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Omnistudio Data Mapper:</p>
              <ul>
                <li>RecruitmentGetApplicantAccount</li>

                <li>RecruitmentPrefillPersonalDetails</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Recruitment/GetApplicantEducationDetails -
              GetApplicantEducationDetails</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Integration Procedure</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets the education details provided by a job applicant from the applicant’s
              person education records.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Integration Procedure:</p>
              <ul>
                <li>Recruitment/GetDataToPrefillEducationDetails - GetDataToPrefillEducationDetails</li>

              </ul>
              <p dir="ltr">Omnistudio Data Mapper:</p>
              <ul>
                <li>RecruitmentGetApplicantAccount</li>

                <li>RecruitmentGetContentDocumentsforApplicantEducationalQualification</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Recruitment/GetDataToPrefillEducationDetails -
              GetDataToPrefillEducationDetails</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Integration Procedure</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets the person education records related to an applicant’s person account,
              and uses the data from the records to prefill the education details in the job
              application.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Omnistudio Data Mapper:</p>
              <ul>
                <li>RecruitmentGetPersonEducationRecords</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Recruitment/GetApplicantWorkExperienceDetails -
              GetApplicantWorkExperienceDetails</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Integration Procedure</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets the work experience details provided by a job applicant from the
              applicant’s person employment records.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Integration Procedure:</p>
              <ul>
                <li>Recruitment/GetDataToPrefillWorkExperienceDetails -
                  GetDataToPrefillWorkExperienceDetails</li>

              </ul>
              <p dir="ltr">Omnistudio Data Mapper:</p>
              <ul>
                <li>RecruitmentGetApplicantAccount</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Recruitment/GetDataToPrefillWorkExperienceDetails -
              GetDataToPrefillWorkExperienceDetails</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Integration Procedure</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets the person employment records related to an applicant’s person account,
              and uses the data from the records to prefill the work experience details in the job
              application.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Omnistudio Data Mapper:</p>
              <ul>
                <li>RecruitmentGetPersonEmploymentRecords</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Recruitment/GetApplicantCompetencyDetails -
              GetApplicantCompetencyDetails</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Integration Procedure</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Gets the competency details provided by a job applicant from the applicant’s
              person competency records.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Omnistudio Data Mapper:</p>
              <ul>
                <li>RecruitmentGetApplicantAccount</li>

                <li>RecruitmentGetPersonCompetencyRecords</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentGetContentDocumentsforApplicantEducationalQualification</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets the IDs of the content document and content version associated with the
              document uploaded by the applicant supporting their educational qualification.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentGetApplicantAccount</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets the ID of the applicant’s person account from the application form
              record for the job application.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentPrefillPersonalDetails</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets the party profile related to the applicant’s person account, and the
              party profile addresses related to the party profile. Uses data from these records to
              automatically populate the applicant’s personal details in the job application form.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentGetPersonEducationRecords</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets the person education records related to a person account.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentGetPersonEmploymentRecords</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets the person employment records related to a person account.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">RecruitmentGetPersonCompetencyRecords</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Gets the person competency records related to a person account.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
        </tbody>
      </table>