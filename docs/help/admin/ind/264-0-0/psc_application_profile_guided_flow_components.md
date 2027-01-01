---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99c58b51dd350f09c4d04c3d665606adda4a0ead2847339283a0da6c20ab0127
title: Application Profile Guided Flow Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_application_profile_guided_flow_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_application_profile_guided_flow_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65eb40fbe8d2d2a405a436ebb5c0be4e85036486e3a79ca3bab79e9708dde3a1
description: Public Sector includes these Omnistudio components for the application profile guided flow. You can create and use custom Omnistudio components to gather additional information from candidates, such as references and work samples.
products:
  - Public Sector
release: "264"
---
# Application Profile Guided Flow Components

Public Sector includes these Omnistudio components for the application profile guided flow. You can create and use custom Omnistudio components to gather additional information from candidates, such as references and work samples.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44542e37">Component</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44542e39">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44542e41">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44542e43">Invoked Components</th>
          </tr>
        </thead>
        <tbody>

          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p>Recruitment/ApplicantProfile -</p>
              <p style="margin-bottom:0;">Applicant Profile</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Omniscript</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Enables a job seeker to create a profile or update the existing profile.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">
              <p>Omniscripts:</p>
              <p>Omnistudio Flexcard:</p>
              <ul>
                <li>Recruitment/ApplicantPersonalDetails - Applicant Personal Details</li>
                <li>Recruitment/ApplicantEducationDetails - Applicant Education Details</li>
                <li>Recruitment/ApplicantExperienceDetails - Applicant Experience Details</li>
                <li>Recruitment/ApplicantCompetencyDetails - Applicant Competency Details</li>
                <li>RecruitmentConfirmProfileSaved</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">Recruitment/ApplicantPersonalDetails - Applicant Personal Details</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Omniscript</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Captures an applicant’s personal details and contact details.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">
              <p>Integration Procedure:</p>
              <p>Omnistudio Data Mappers:</p>
              <ul>
                <li>Recruitment/UpsertApplicantPersonalDetails - UpsertApplicantPersonalDetails</li>
                <li>RecruitmentGetApplicantAccountID</li>
                <li>RecruitmentPrefillPersonalDetails</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">Recruitment/ApplicantEducationDetails - Applicant Education Details</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Omniscript</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Captures the applicant’s educational details and supporting documents.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">
              <p>Integration Procedures:</p>
              <p>Omnistudio Data Mappers:</p>
              <ul>
                <li>Recruitment/GetDataToPrefillEducationDetails - GetDataToPrefillEducationDetails</li>
                <li>Recruitment/GetContentDocumentsForApplicantEducationalQualification - GetContentDocumentsForApplicantEducationalQualification</li>
                <li>RecruitmentGetApplicantAccountID</li>
                <li>RecruitmentTransformEducationDetailsForCertificateUpload</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">Recruitment/ApplicantExperienceDetails - Applicant Experience Details</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Omniscript</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Captures the details of the applicant’s work experience.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">
              <p>Integration Procedure:</p>
              <p>Omnistudio Data Mappers:</p>
              <ul>
                <li>Recruitment/GetDataToPrefillWorkExperienceDetails - GetDataToPrefillWorkExperienceDetails</li>
                <li>RecruitmentGetApplicantAccountID</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">Recruitment/ApplicantCompetencyDetails - Applicant Competency Details</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Omniscript</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Captures the applicant's competency details.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">
              <p>Omnistudio Data Mappers:</p>
              <ul>
                <li>RecruitmentGetApplicantAccountID</li>
                <li>RecruitmentGetPersonCompetencyRecords</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">Recruitment/ApplicantCommPrefsAndDataConsent - GetApplicantConsentDetails</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Integration Procedure</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Retrieves applicant consent details.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">
              <p>Omnistudio Data Mappers:</p>
              <ul>
                <li>RecruitmentGetApplicationFormIdFromIfs</li>
                <li>RecruitmentGetApplicationDetails</li>
                <li>RecruitmentPrefillPersonalDetails</li>
                <li>APSRecruitmentFetchCommSubscriptionChannelType</li>
                <li>APSRecruitmentFetchApplicantConsentDetails</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">Recruitment/ApplicantCommPrefsAndDataConsent - UpsertApplicantConsent</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Integration Procedure</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Creates or updates contact point consent records.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">
              <p>Omnistudio Data Mappers:</p>
              <ul>
                <li>APSRecruitmentCreateContactPointEmail</li>
                <li>APSRecruitmentFetchCommSubscriptionChannelType</li>
                <li>APSRecruitmentUpsertCommSubscriptionConsent</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">Recruitment/ApplicantCommunicationPreferen cesAndDataConsent - GetUserAccount</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Integration Procedure</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Gets the account ID and name for the current user and the user's first and last name. Supports person and employee users.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">
              <p>Omnistudio Data Mappers:</p>
              <ul>
                <li>RecruitmentGetCurrentUserDetails</li>
                <li>RecruitmentGetEmployeeAccountDetails</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">Recruitment/UpsertApplicantPersonalDetails - UpsertApplicantPersonalDetails</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Integration Procedure</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">To save the applicant’s personal details, creates or updates a party profile related to the applicant’s person account and party profile addresses related to the party profile.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">
              <p>Omnistudio Data Mapper:</p>
              <ul>
                <li>RecruitmentUpsertPersonalDetails</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">Recruitment/GetDataToPrefillEducationDetails - GetDataToPrefillEducationDetails</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Integration Procedure</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Gets the person education records related to an applicant’s person account, and uses the data from the records to prefill the education details in the job application.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">
              <p>Omnistudio Data Mapper:</p>
              <ul>
                <li>RecruitmentGetPersonEducationRecords</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">Recruitment/GetContentDocumentsForApplicantEducationalQualification - GetContentDocumentsForApplicantEducationalQualification</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Integration Procedure</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Gets details of the content documents associated with the educational qualification documents uploaded by the applicant.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">
              <p>Omnistudio Data Mappers:</p>
              <ul>
                <li>RecruitmentGetPersonEducationRecords</li>
                <li>RecruitmentGetContentDocumentsforApplicantEducationalQualification</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">Recruitment/GetDataToPrefillWorkExperienceDetails - GetDataToPrefillWorkExperienceDetails</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Integration Procedure</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Gets the person employment records related to an applicant’s person account, and uses the data from the records to prefill the work experience details in the job application.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">
              <p>Omnistudio Data Mapper:</p>
              <ul>
                <li>RecruitmentGetPersonEmploymentRecords</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">RecruitmentCreateDocumentChecklistItem</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Creates a document checklist item for a file uploaded by an applicant and associates it with the content document through a content document link.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">&nbsp;</td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">RecruitmentCreateContentDocumentLinks</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Creates content document links to associate content documents to a record.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">&nbsp;</td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">RecruitmentGetPositionTitleAndRequisitionID</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Gets the position title and requisition ID related to the recruitment posting selected by the applicant.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">&nbsp;</td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">RecruitmentGetApplicantAccountID</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Gets the ID of the person account related to the applicant’s user record.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">&nbsp;</td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">RecruitmentPrefillPersonalDetails</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Gets the party profile related to the applicant’s person account, and the party profile addresses related to the party profile. Uses data from these records to automatically populate the applicant’s personal details in the job application form.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">&nbsp;</td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">RecruitmentUpsertPersonalDetails</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Creates or updates a party profile related to a person account, and party profile addresses related to the party profile.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">&nbsp;</td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">RecruitmentTransformEducationDetailsForCertificateUpload</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Transforms the education details provided by the applicant to be shown in the Upload Certificates step of the job application.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">&nbsp;</td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">RecruitmentGetPersonEducationRecords</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Gets the person education records related to a person account.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">&nbsp;</td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">RecruitmentGetContentDocumentsforApplicantEducationalQualification</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Gets the IDs of the content document and content version associated with the document uploaded by the applicant supporting their educational qualification.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">&nbsp;</td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">RecruitmentGetPersonEmploymentRecords</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Gets the person employment records related to a person account.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">&nbsp;</td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">RecruitmentGetPersonCompetencyRecords</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Gets the person competency records related to a person account.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">&nbsp;</td>
          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e37 ">
              <p style="margin-bottom:0;">RecruitmentConfirmProfileSaved</p>
            </td>
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e39 ">
              <p style="margin-bottom:0;">Omnistudio Flexcard</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e41 ">
              <p style="margin-bottom:0;">Confirms that the profile details provided by the job seeker are saved.</p>
            </td>
            <td data-label="Invoked Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d44542e43 ">&nbsp;</td>
          </tr>
        </tbody>
      </table>