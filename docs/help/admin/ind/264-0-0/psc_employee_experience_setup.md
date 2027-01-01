---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5da788e8662d34a1cf6447ab7c9a9bbeb4522c8c52e966090496e148ca7de6d
title: Employee Experience for Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_employee_experience_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_employee_experience_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d76c00861e523e2ca38230a866bcf2ea378568afb8953f69f30ffef2aca8f750
description: Provide government employees with as much support as external constituents by using Public Sector functionalities. Give users access to Employee Experience. Review and assign the prebuilt permission sets.
products:
  - Public Sector
release: "264"
---
# Employee Experience for Public Sector

Provide government employees with as much support as external constituents by using Public Sector functionalities. Give users access to Employee Experience. Review and assign the prebuilt permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Use the prebuilt applications in Public Sector to address your employees' specific needs, such as:

[Benefits Management](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_assistance.htm&language=en_US): Allow employees to apply and enroll in benefits offered by the agency.

[Grants Management](https://help.salesforce.com/s/articleView?id=ind.psc_grantmaking.htm&language=en_US): Allow employees to apply for education, research, and other grants.

[Inspections Management](https://help.salesforce.com/s/articleView?id=ind.psc_concept_admin_inspection.htm&language=en_US): Conduct and review findings from internal audits, compliance, and safety inspections.

[License and Permit Management](https://help.salesforce.com/s/articleView?id=ind.psc_concept_admin_licensingandpermitting.htm&language=en_US): Issue licenses, permits, certifications, accreditation, and other authorizations to your employees.

[Provider Management](https://help.salesforce.com/s/articleView?id=ind.psc_provider_management.htm&language=en_US): Find service providers who can provide training, counseling, or other services to employees.

[Talent Recruitment Management](https://help.salesforce.com/s/articleView?id=ind.psc_talent_recruitment_management.htm&language=en_US): Engage internal candidates and hiring managers and interviewers in the hiring process.

## Get Started with Employee Experience

To enable employees to use the Public Sector capabilities:

- For each employee, in Setup, make sure their User License is **Salesforce Platform**.
- Grant access to the Case object in Lightning Experience.
- Assign them the appropriate permission sets based on capability requirements, as specified in later sections.
- Set up the required workflows:
    - Create sites by using these Experience Cloud site templates:
        - Licenses and Permits: Enables employees to assess their license needs, complete and track applications, and file complaints
        - Employee Site for Recruitment: Enables hiring managers to review and approve recruitment requisitions and job postings, and interviewers to evaluate applicants
        - [Employee Portal Setup](https://help.salesforce.com/s/articleView?id=service.es_employee_hub_set_up.htm&language=en_US): Allows employees to access the employee service capabilities
    - Create console apps in Lightning Experience.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Although Service Cloud features direct you to assign the Unified Employee License (UEL) user license, for Public Sector Solutions, assign the Lightning Platform - One App user license instead.

## Accessing Case Object in Lightning Experience

For employees to access Public Sector capabilities and HR Service through the Lightning Experience interface, grant them access to the Case object in Lightning Experience. For more information, see the Knowledge Article: [Grant users with Lightning Platform license access to Case object](https://help.salesforce.com/s/articleView?id=000388826&type=1&language=en_US).

## Accessing Public Sector Capabilities

Grant government employees the required permissions to use Public Sector. Assign either the Employee\_Experience\_User permission set group, or individually assign permission sets based on the capabilities employees need. The Employee\_Experience\_User permission set group provides many common features.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="The Employee Experience Permission Set Group Includes:">
        <caption>The Employee Experience Permission Set Group Includes:</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31692e172">Capability</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31692e175">Permission set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31692e178">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e172 "><a href="https://help.salesforce.com/s/articleView?id=ind.psc_setup_use_dynamic_assessments.htm&amp;release=264.0.0&amp;type=5" title="Design Dynamic Assessments that provide a responsive and streamlined way to capture information and provide your users with flexibility over onsite or virtual inspections, investigations, and evaluations.">Dynamic Assessments</a></td>

            <td data-label="Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e175 ">Assessment for Employee Community</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e178 ">For supervisors to administer assessments and for employees to complete the
              assessments</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d31692e172 "><a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt.htm&amp;language=en_US" target="_blank">Program and Case Management</a></td>

            <td data-label="Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e175 ">Benefits and Care Plans for Employee Community</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e178 ">For supervisors to create care plans, and assign benefits and goals to
              employees, and for employees to view their care plans, benefits, and goals</td>

          </tr>
          <tr class="">
            <td data-label="Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e175 ">Case Management for Employee Community</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e178 ">For employees and supervisors to create and manage cases, applications,
              complaints, and referrals, and to gain access to provider, person, household
              information, life events, timeline, and relationship graphs</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e172 "><a href="https://help.salesforce.com/s/articleView?id=ind.psc_case_proceedings.htm&amp;language=en_US" target="_blank">Investigative Case Management</a></td>

            <td data-label="Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e175 ">Case Proceedings for Employee Community</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e178 ">For employees and supervisors who are participants in case investigations to
              gain access to case proceedings</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e172 "><a href="https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter.htm&amp;language=en_US" target="_blank">Criteria-Based Search and Filter</a></td>

            <td data-label="Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e175 ">Criteria-Based Search and Filter for Experience Cloud</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e178 ">For employees and supervisors to find information based on search and filter
              criteria by using a custom search experience.</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e172 "><a href="https://help.salesforce.com/s/articleView?id=ind.psc_evidence_management.htm&amp;language=en_US" target="_blank">Evidence Management</a></td>

            <td data-label="Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e175 ">Evidence Management for Employee Community</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e178 ">For employees and supervisors to track evidence for complaint and case
              investigations, and case participants to gain access to the evidence in a
              case</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e172 "><a href="https://help.salesforce.com/s/articleView?id=ind.psc_concept_admin_licensingandpermitting.htm&amp;language=en_US" target="_blank">Licensing and Permitting</a></td>

            <td data-label="Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e175 ">Employee Experience for Public Sector</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e178 ">For supervisors to issue licenses, permits, and other authorizations to
              employees, and for employees to submit and track the applications for licenses and
              permits</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d31692e172 "><a href="https://help.salesforce.com/s/articleView?id=ind.psc_grantmaking.htm&amp;language=en_US" target="_blank">Grantmaking</a></td>

            <td data-label="Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e175 ">Grantmaking for Experience Cloud</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e178 ">For grant seekers to view funding opportunities and manage their own
              applications, funding awards, and budgets in Experience Cloud</td>

          </tr>
          <tr class="">
            <td data-label="Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e175 ">Grantmaking External Reviewer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e178 ">For users to perform grant application reviews in Experience Cloud</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e172 "><a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management.htm&amp;language=en_US" target="_blank">Outcome Management</a></td>

            <td data-label="Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e175 ">Outcome Management for Experience Cloud</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e178 ">For employees and supervisors to report data for the indicators assigned to
              them and track program outcomes</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Additional Permission Sets for Employees">
        <caption>Additional Permission Sets for Employees</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31692e339">Capability</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31692e342">Permission set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31692e345">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e339 "><a href="https://help.salesforce.com/s/articleView?id=ind.psc_talent_recruitment_management.htm&amp;language=en_US" target="_blank">Talent Recruitment Management</a></td>

            <td data-label="Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e342 ">
              <ul>
                <li>Talent Recruitment Management Employee Access</li>

                <li>Talent Recruitment Management Hiring Manager Access</li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e345 ">For employees and hiring managers who are involved in the recruitment process
              to gain access to the Talent Recruitment Management features and objects from the
              employee site</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e339 "><a href="https://help.salesforce.com/s/articleView?id=ind.psc_agentforce_for_public_sector_solutions.htm&amp;language=en_US&amp;type=5" target="_blank">Agentforce for Public Sector</a></td>

            <td data-label="Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e342 ">Agentforce Company Community Permissions for Public Sector</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31692e345 ">
              <p>For employees to gain access to these AI agents:</p>
              <ul>
                <li>Job Recommendation</li>

                <li>Complaint Intake</li>

                <li>Benefit Assistance</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>