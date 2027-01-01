---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34a48a667b5818ee98941c8bc0256342b968f90e2dffaea48c8ead007b5d658c
title: Pharmacy Benefits Verification Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2011c29855c7e7eecff40c567fadceaca82200545a3720d9c742f3fa62ba839f
description: Pharmacy Benefits Verification uses a data model that’s FHIR-CARIN and NCPDP aligned to store the data and make the data model interoperable.
products:
  - Life Sciences
release: "264"
---
# Pharmacy Benefits Verification Data Model

Pharmacy Benefits Verification uses a data model that’s FHIR-CARIN and NCPDP aligned to store the data and make the data model interoperable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

Here’s the set of objects pharmacy benefits verification requests and responses use, and the level of access that your users need for those objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The table covers base objects first, followed by objects specific to this feature.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d200329e77">Object</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d200329e80">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d200329e83">Access</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Account </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Business Accounts represent organizations involved with your business and Person
              Accounts represent patients.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Contact</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents a contact, which is a person associated with an account.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Contact Point Address</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents a contact’s billing or shipping address, which is associated with an
              individual or person account. </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 "> Contact Point Phone</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents a contact’s phone number, which is associated with an individual or
              person account. </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Member Plan</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents the details of the insurance coverage for a member or subscriber.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

                <li>Delete</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Purchaser Plan</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents the payer plan that a purchaser makes available to its members and members’
              dependents.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Medication</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents detailed information of different medications.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Medication Request</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents a request or order for the supply of a medication.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Healthcare Provider</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents business-level details of the healthcare organization or the
              prescriber.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Healthcare Provider NPI</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents identifiers from the National Provider Identifier that are assigned
              to every facility and licensed practitioner in the United States. </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

                <li>Delete</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Identifier</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents the identifier information for a healthcare provider.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Code Set</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents various life sciences defined codes in the context of their systems and
              versions of those systems. These codes are used in all sorts of digital records.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

                <li>Delete</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Unit of Measure</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents the units of measure for products and care program products.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Care Program</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents a set of activities, such as a patient therapy, financial assistance,
              education, wellness, or fitness plan, offered to participants by an employer or
              insurer.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Care Program Enrollee</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents a patient enrolled in a care program.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Care Program Product</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents the affiliation between a care program and a care program product, care
              program provider, or both.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Product</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents a drug or a medication that’s prescribed to a care program
              enrollee.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Care Benefit Verify Request</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents a request for the verification of pharmacy benefits.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

                <li>Delete</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Coverage Benefit</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents the pharmacy benefits provided to a patient covered by a purchaser’s
              plan.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Coverage Benefit Item</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents a specific service covered by the insurance plan.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e77 ">Coverage Benefit Item Limit</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e80 ">Represents the details associated with a specific benefit as it relates to
              expenditures, limits, coverage levels, eligibility, and
              exclusion.</td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d200329e83 ">
              <ul>
                <li>Create</li>

                <li>Read</li>

                <li>Edit</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>