---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d13e4f208e7a366b3467a4660cac73866b4c5103ef06910d98fe24552593cb1
title: Financial Assistance Program Data Model and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c98e15d0efe5eb7b75aa1ae13dc8c9c841a75aab2ba1b345768268f050b49181
description: Financial Assistance Program uses a data model that supports interoperability. Enable you patient services representative to apply for a financial assistance application and file an appeal on behalf of a care program enrollee by assign appropriate level of access to the relevant objects.
products:
  - Life Sciences
release: "264"
---
# Financial Assistance Program Data Model and Permissions

Financial Assistance Program uses a data model that supports interoperability. Enable you patient services representative to apply for a financial assistance application and file an appeal on behalf of a care program enrollee by assign appropriate level of access to the relevant objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

Here’s the set of objects and the level of user access required for the Financial Assistance Program application and appeal process.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d105015e71">Object</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d105015e74">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d105015e77">Access</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Applicant</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents information about the individual that’s applying for the Financial
              Assistance Program.&nbsp;</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Application Form</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents the high-level information of an application that's submitted for
              the program.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

              </ul>
              <p style="margin-bottom:0;">Assign the View All Records permission to enable patient services representatives
                to view the applications submitted by other patient services representatives.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Application Form Relation</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents the relationship between an application form and the
              program.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Assessment</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Stores the header data for an assessment.&nbsp;</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Assessment Question</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents the container object that stores the questions required for an
              assessment.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Assessment Question Response</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents the container object that stores the questions required for an
              assessment.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Assessment Question Version</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Stores the question versions for the assessment questions.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Benefit</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents information about benefits associated with the program.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Benefit Assignment</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents the enrollment information of an individual that is captured in an
              application.&nbsp;</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Benefit Disbursement</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents the allocation of an enrollee's benefit that can be made as monetary
              or non-monetary with different frequencies.&nbsp;</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Benefit Type</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents information about the type of benefits</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Care Benefit Verify Request</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Request for verification of benefits.&nbsp;</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Care Program</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents a set of activities, such as a patient therapy, financial
              assistance, education, wellness, or fitness plan, offered to participants by an
              employer or insurer.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Care Program Enrollee </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents a participant enrolled in a care program.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Care Program Enrollee Product </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents the affiliation between a care program enrollee and a care program
              product, a care program provider, or both.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Care Program Product </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents the affiliation between a care program and a care program product,
              care program provider, or both.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Case</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents an appeal filed for a rejected application.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Create</li>

                <li>Edit</li>

                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Coverage Benefit</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents the benefits provided to a covered member by a purchaser’s
              plan.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Coverage Benefit Item</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Specific service covered by the insurance plan.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Coverage Benefit Item Limit</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Allows you to track details associated with a specific benefit as it relates to
              expenditures, limits, coverage levels, eligibility, and exclusion.&nbsp;</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Medication </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents detailed information about different medications.&nbsp;</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Medication Request </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents a request or order for the supply of medication, along with
              information about how it should be administered.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Member Plan</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents details about the insurance coverage for a member or
              subscriber.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Omni Process Assessment Question Version</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents a junction between an OmniScript process and an assessment question
              version.&nbsp;</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Process exception </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents a business exception, such as a processing failure on an order
              summary.&nbsp;</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Program </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents information about the enrollment and disbursement of benefits in a
              program.&nbsp;</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Program Enrollment </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents details of enrollment for benefits in a program.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Purchaser Plan </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents the payer plan that a purchaser makes available to its members and
              members’ dependents.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Service Catalog Request</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents a request made by a user using the Service Catalog.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Create</li>

                <li>Edit</li>

                <li>Read</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e71 ">Service Catalog Item Dependency</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e74 ">Represents the dependencies of a service catalog item</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105015e77 ">
              <ul>
                <li>Create</li>

                <li>Edit</li>

                <li>Read</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Life Sciences Cloud Developer Guide_: Financial Assistance Program](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/lsc_financial_assistance_program_data_model.htm)