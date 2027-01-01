---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9dd653fd7a7b180d89fd3f5765cfc1f6f197aea6078bdfa3c2efe976c09c08fb
title: Job Application Guided Flow Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_job_application_flow_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_job_application_flow_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e571bbebc02684ee7c31b74a81756077fe956e73b501d219c8a5352a16fc705d
description: Public Sector includes these Omnistudio components for the job application guided flow. You can create and use custom Omnistudio components to gather additional information from candidates, such as references and work samples.
products:
  - Public Sector
release: "264"
---
# Job Application Guided Flow Components

Public Sector includes these Omnistudio components for the job application guided flow. You can create and use custom Omnistudio components to gather additional information from candidates, such as references and work samples.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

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
            <p dir="ltr">Recruitment/JobApplication - </p>
            <p style="margin-bottom:0;" dir="ltr">Job Application</p>
          </td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omniscript</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Enables an applicant to apply for a job position vacancy.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Omniscripts:</p>
            <ul>
              <li>Recruitment/JobOpeningDetails - Job Opening Details</li>

              <li>Recruitment/ApplicantPersonalDetails - Applicant Personal Details</li>

              <li>Recruitment/ApplicantEducationDetails - Applicant Education Details</li>

              <li>Recruitment/ApplicantExperienceDetails - Applicant Experience Details</li>

              <li>Recruitment/ApplicantCompetencyDetails - Applicant Competency Details</li>

              <li>Recruitment/ApplicantResume - Applicant Resume</li>

            </ul>
            <p dir="ltr">Integration Procedure:</p>
            <ul>
              <li>Recruitment/CreateApplicationFormAndRelatedRecords -
                CreateApplicationFormAndRelatedRecords</li>

            </ul>
            <p dir="ltr">Omnistudio Data Mapper:</p>
            <ul>
              <li>RecruitmentCreatePreliminaryApplicationReference</li>

            </ul>
            <p>Omnistudio Flexcard:</p>
            <ul>
              <li>RecruitmentConfirmApplicationSubmission</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Recruitment/JobOpeningDetails - Job Opening Details</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omniscript</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Shows the position title and the requisition ID of the job opening that the
            user is applying for.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Omnistudio Data Mapper:</p>
            <ul>
              <li>RecruitmentGetPositionTitleAndRequisitionID</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Recruitment/ApplicantPersonalDetails - Applicant Personal Details</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omniscript</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Captures an applicant’s personal details and contact details.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Integration Procedure:</p>
            <ul>
              <li>Recruitment/UpsertApplicantPersonalDetails - UpsertApplicantPersonalDetails</li>

            </ul>
            <p dir="ltr">Omnistudio Data Mappers:</p>
            <ul>
              <li>RecruitmentGetApplicantAccountID</li>

              <li>RecruitmentPrefillPersonalDetails</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Recruitment/ApplicantEducationDetails - Applicant Education Details</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omniscript</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Captures the applicant’s educational details and supporting
            documents.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Integration Procedures:</p>
            <ul>
              <li>Recruitment/GetDataToPrefillEducationDetails - GetDataToPrefillEducationDetails</li>

              <li>Recruitment/GetContentDocumentsForApplicantEducationalQualification -
                GetContentDocumentsForApplicantEducationalQualification</li>

            </ul>
            <p dir="ltr">Omnistudio Data Mappers:</p>
            <ul>
              <li>RecruitmentGetApplicantAccountID</li>

              <li>RecruitmentTransformEducationDetailsForCertificateUpload</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Recruitment/ApplicantExperienceDetails - Applicant Experience Details</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omniscript</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Captures the details of the applicant’s work experience.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Integration Procedure:</p>
            <ul>
              <li>Recruitment/GetDataToPrefillWorkExperienceDetails -
                GetDataToPrefillWorkExperienceDetails</li>

            </ul>
            <p dir="ltr">Omnistudio Data Mappers:</p>
            <ul>
              <li>RecruitmentGetApplicantAccountID</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Recruitment/ApplicantCompetencyDetails - Applicant Competency Details</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Omniscript</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Captures the applicant's competency details.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Omnistudio Data Mappers:</p>
            <ul>
              <li>RecruitmentGetApplicantAccountID</li>

              <li>RecruitmentGetPersonCompetencyRecords</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Recruitment/ApplicantResume - Applicant Resume</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omniscript</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Enables an applicant to upload a resume for a job application.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">​​Recruitment/CreateApplicationFormAndRelatedRecords -
            CreateApplicationFormAndRelatedRecords</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Integration Procedure</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Creates an application form record, associates it with a relevant recruitment
            requisition through an application form relation, and then creates document checklist items
            for the uploaded job application documents.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Omnistudio Data Mappers:</p>
            <ul>
              <li>RecruitmentCreateApplicationForm</li>

              <li>RecruitmentGetApplicationDetails</li>

              <li>RecruitmentCreateDocumentChecklistItem</li>

              <li>RecruitmentCreateContentDocumentLinks</li>

              <li>RecruitmentUpdatePreliminaryApplicationReference</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Recruitment/UpsertApplicantPersonalDetails -
            UpsertApplicantPersonalDetails</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Integration Procedure</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">To save the applicant’s personal details, creates or updates a party profile
            related to the applicant’s person account and party profile addresses related to the party
            profile.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Omnistudio Data Mapper:</p>
            <ul>
              <li>RecruitmentUpsertPersonalDetails</li>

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
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Recruitment/GetContentDocumentsForApplicantEducationalQualification -
            GetContentDocumentsForApplicantEducationalQualification</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Integration Procedure</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets details of the content documents associated with the educational
            qualification documents uploaded by the applicant.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Omnistudio Data Mappers:</p>
            <ul>
              <li>RecruitmentGetPersonEducationRecords</li>

              <li>RecruitmentGetContentDocumentsforApplicantEducationalQualification</li>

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
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentCreatePreliminaryApplicationReference</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Creates a preliminary application reference for a job application.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentCreateApplicationForm</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Creates an application form and relates it to the relevant recruitment
            requisition through an application form relation.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentGetApplicationDetails</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets the details of an application form based on the application record
            ID.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentCreateDocumentChecklistItem</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Creates a document checklist item for a file uploaded by an applicant and
            associates it with the content document through a content document link.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentCreateContentDocumentLinks</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Creates content document links to associate content documents to a
            record.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentUpdatePreliminaryApplicationReference</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Updates the preliminary application reference to Submitted when the applicant
            completes the associated job application. </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentGetPositionTitleAndRequisitionID</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets the position title and requisition ID related to the recruitment posting
            selected by the applicant.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentGetApplicantAccountID</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets the ID of the person account related to the applicant’s user
            record.</td>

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
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentUpsertPersonalDetails</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Creates or updates a party profile related to a person account, and party
            profile addresses related to the party profile.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentTransformEducationDetailsForCertificateUpload</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Transforms the education details provided by the applicant to be shown in the
            Upload Certificates step of the job application.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentGetPersonEducationRecords</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets the person education records related to a person account.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

        </tr>
        <tr class="">
          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">RecruitmentGetContentDocumentsforApplicantEducationalQualification</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Data Mapper</td>

          <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Gets the IDs of the content document and content version associated with the
            document uploaded by the applicant supporting their educational qualification.</td>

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
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">RecruitmentConfirmApplicationSubmission</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Omnistudio Flexcard</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Shows a message to confirm that the applicant has submitted the job application
            and provides a reference ID to track the application status.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

        </tr>
      </tbody>
    </table>