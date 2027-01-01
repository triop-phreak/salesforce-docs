---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aaae174e657af631687d3ada47304b9794196e62f1c36f283bdc37dd52c0b25b
title: How Nonprofit Cloud Models Groups and Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/group_membership_how_nonprofit_cloud_models_groups_relationships.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.group_membership_how_nonprofit_cloud_models_groups_relationships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90572ef489be55036cf43fe368daf2020323e5e2f7d0c08e370c02cdb788ca53
description: Group Membership enables a nonprofit to define relationships for its stakeholders. Use the objects to map program participants and their families, donors of all types, and supporting grantmakers and other organizations.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# How Nonprofit Cloud Models Groups and Relationships

Group Membership enables a nonprofit to define relationships for its stakeholders. Use the objects to map program participants and their families, donors of all types, and supporting grantmakers and other organizations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Nonprofit Cloud</td></tr></tbody></table>

Here are a few examples of how to map stakeholder relationships by using the Group Membership objects in Nonprofit Cloud.

## Example 1: An individual donor

  
| Data | Object | Record |
| --- | --- | --- |
| An individual donor | Person Account | A person account with details about the donor |

## Example 2: A program participant and their family

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3221e128">Data</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3221e131">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3221e134">Record</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e128 ">A program participant</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e131 ">Person Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e134 ">A person account with details about the participant</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e128 ">The program participant’s spouse</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e131 ">Person Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e134 ">A person account with details about the participant’s spouse</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e128 ">The program participant’s child</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e131 ">Person Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e134 ">A person account with details about the participant’s child</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e128 ">The program participant’s household</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e131 ">Business Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e134 ">A business account that represents the household</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e128 ">Details about the program participant’s household</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e131 ">Party Relationship Group</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e134 ">A party relationship group whose type is Household and describes the business account
              as a household</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e128 ">The relationship between the program participant's household and its members</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e131 ">Account Contact Relationship</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e134 ">
              <p>Three account-contact relationships to define each individual’s role in the household:</p>
              <ul>
                <li>Participant to business account</li>
                <li>Spouse to business account</li>
                <li>Child to business account</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e128 ">The relationships between the program participant’s family members</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e131 ">Contact Contact Relationship</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e134 ">
              <p>Six contact-contact relationships:&nbsp;</p>
              <ul>
                <li>Participant to spouse</li>
                <li>Participant to child</li>
                <li>Spouse to participant</li>
                <li>Spouse to child</li>
                <li>Child to participant</li>
                <li>Child to spouse</li>
              </ul>
              <p style="margin-bottom:0;">Each contact-contact relationship is related to a party role relationship record
                that describes the relationship.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Example 3: A major donor, their business, and their philanthropic advisory firm

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3221e271">Data</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3221e274">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3221e277">Record</th>
          </tr>
        </thead>
        <tbody id="group_membership_how_nonprofit_cloud_models_groups_relationships__tbody_e4l_3jy_11c">
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e271 ">A major donor</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e274 ">Person Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e277 ">A person account with details about the donor</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e271 ">A philanthropic advisory firm</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e274 ">Business Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e277 ">A business account with details about the advisory firm</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e271 ">The donor’s household</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e274 ">Business Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e277 ">A business account that represents the donor’s household</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e271 ">Details about the donor’s household</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e274 ">Party Relationship Group</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e277 ">A party relationship group whose type is Household and describes the business account
              as a household</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e271 ">The donor’s business</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e274 ">Business Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e277 ">A business account that represents the business</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e271 ">The relationship between the donor and their household</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e274 ">Account Contact Relationship</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e277 ">An account-contact relationship that connects the donor’s person account to the
              household business account and defines the donor's role</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e271 ">The relationship between the donor and their business</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e274 ">Account Contact Relationship</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e277 ">An account-contact relationship that connects the donor’s person account to the
              business account and defines the donor's role</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e271 ">The relationship between the donor’s household and their philanthropic advisory
              firm</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e274 ">Account Account Relationship</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d3221e277 ">
              <p>Two account-account relationships:</p>
              <ul>
                <li>Donor household to philanthropic advisory firm</li>
                <li>Philanthropic advisory firm to donor household</li>
              </ul>
              <p style="margin-bottom:0;">Each account-account relationship is related to a party role relationship record
                that describes the relationship.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Example 4: A grantmaking organization and its staff

  
| Data | Object | Record |
| --- | --- | --- |
| A grantmaking organization | Business Account | A business account that represents the grantmaking organization |
| The organization’s executive director | Person Account | A person account with details about the executive director |
| The organization’s program officer | Person Account | A person account with details about the program officer |
| The relationship between the organization and each staff member | Account Contact Relationship | Two account-contact relationships, one for each person account relating it to the business account |