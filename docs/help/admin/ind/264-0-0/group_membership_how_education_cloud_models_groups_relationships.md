---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b73bc2c76e45de384cf78c97bc1c6c214656c1e801d7cbd929c1e440998e2a8a
title: How Education Cloud Models Groups and Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/group_membership_how_education_cloud_models_groups_relationships.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.group_membership_how_education_cloud_models_groups_relationships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df8daf02d604d4a7a9f4880bcca0626377d6121b1dc6fe3e7c473cabff3df801
description: Educational institutions use group membership to define relationships for the institution’s constituents. Use the objects to connect learners and their families, and the institution to departments, colleges, and services.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# How Education Cloud Models Groups and Relationships

Educational institutions use group membership to define relationships for the institution’s constituents. Use the objects to connect learners and their families, and the institution to departments, colleges, and services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Education Cloud</td></tr></tbody></table>

Here are a few examples of how to map constituent relationships by using the Group Membership objects in Education Cloud.

## Example 1: An individual constituent

  
| Data | Object | Record |
| --- | --- | --- |
| An applicant | Person Account | A person account with details about the applicant |
| A learner | Person Account | A person account with details about the learner |
| An alumnus | Person Account | A person account with details about the alumnus |
| A staff member | Person Account | A person account with details about the staff member |
| A faculty member | Person Account | A person account with details about the faculty member |
| A donor | Person Account | A person account with details about the donor |
| A mentor | Person Account | A person account with details about the mentor |

## Example 2: A learner’s family

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d864e201">Data</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d864e204">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d864e207">Record</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e201 ">A learner’s parent or guardian</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e204 ">Person Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e207 ">A person account with details about the learner’s parent or guardian</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e201 ">A learner’s sibling</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e204 ">Person Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e207 ">A person account with details about the learner’s sibling</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e201 ">A learner’s family</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e204 ">Household Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e207 ">A household account that represents the learner’s household</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e201 ">The relationship between the learner and their parent or guardian</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e204 ">Account Contact Relationship</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e207 ">An account-contact relationship that connects the learner’s person account to the contact record of their parent or guardian</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e201 ">The relationship between the learner’s household and its members</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e204 ">Account Contact Relationship</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e207 ">
              <p>Three account-contact relationships to define each individual’s role in the household.</p>
              <ul>
                <li>Learner to household account</li>
                <li>Parent to household account</li>
                <li>Sibling to household account</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e201 ">The relationship between the learner’s family members</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e204 ">Contact Contact Relationship</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e207 ">
              <p>Six contact-contact relationships:&nbsp;</p>
              <ul>
                <li>Learner to parent or guardian</li>
                <li>Learner to sibling</li>
                <li>Parent or guardian to learner</li>
                <li>Parent or guardian to sibling</li>
                <li>Sibling to learner</li>
                <li>Sibling to parent or guardian</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Example 3: An organization

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d864e330">Data</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d864e333">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d864e336">Record</th>
          </tr>
        </thead>
        <tbody id="group_membership_how_education_cloud_models_groups_relationships__tbody_e4l_3jy_11c">
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e330 ">A school</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e333 ">Business Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e336 ">A business account with details about the school</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e330 ">A college or department</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e333 ">Business Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e336 ">A business account with details about the college or department</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e330 ">A support service</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e333 ">Business Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e336 ">A business account with details about the support service</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e330 ">The relationship between a learner and their school.</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e333 ">Account Contact Relationship</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e336 ">An account-contact relationship that connects the learner’s person account to the school’s business account and defines the learner’s role</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e330 ">A college admissions consulting firm</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e333 ">Business Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e336 ">A business account with details about the consulting firm</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e330 ">An individual agent for the consulting firm</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e333 ">
              <p>Contact</p>
              <p style="margin-bottom:0;">This individual is the only instance where a person is represented as a contact.</p>
            </td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e336 ">A contact record with details about the agent</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e330 ">The relationship between the learner and the agent</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e333 ">Account Contact Relationship</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e336 ">An account-contact relationship that connects the learner’s person account to the agent’s contact record and defines the learner’s role</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e330 ">The relationship between the learner and the consulting firm</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e333 ">Account Contact Relationship</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e336 ">An account-contact relationship that connects the learner’s person account to the consulting firm’s business account and defines the learner’s role</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e330 ">The relationship between the learner’s household and the consulting firm</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e333 ">Account Account Relationship</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d864e336 ">
              <p>Two account-account relationships:</p>
              <ul>
                <li>Learner household to college admissions consulting firm</li>
                <li>College admissions consulting firm to learner household</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>