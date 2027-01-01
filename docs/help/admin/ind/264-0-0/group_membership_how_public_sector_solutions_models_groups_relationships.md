---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0407f782533d9cc4a3e4a4388150d555e348431ae34f1788c7a9f5afe6f71a2
title: How Public Sector Solutions Models Groups and Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/group_membership_how_public_sector_solutions_models_groups_relationships.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.group_membership_how_public_sector_solutions_models_groups_relationships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 353614686ec4cb9497f0ef75410445d6b8dca3895be44ee4abe5d4ba842110bc
description: In Public Sector Solutions, use party relationship groups to organize constituents under a single household and connect related households or associated business accounts, such as the constituent’s employer or health insurance provider.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# How Public Sector Solutions Models Groups and Relationships

In Public Sector Solutions, use party relationship groups to organize constituents under a single household and connect related households or associated business accounts, such as the constituent’s employer or health insurance provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Public Sector Solutions</td></tr></tbody></table>

Here are a few examples of how to map constituent relationships by using the Group Membership objects in Public Sector Solutions.

## Example 1: An individual constituent

  
| Data | Object | Record |
| --- | --- | --- |
| An individual constituent | Person Account | A person account with details about the constituent |

## Example 2: A benefit recipient and their family

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1049e131">Data</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1049e134">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1049e137">Record</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e131 ">A benefit recipient</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e134 ">Person Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e137 ">A person account with details about the benefit recipient</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e131 ">The benefit recipient’s spouse</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e134 ">Person Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e137 ">A person account with details about the benefit recipient’s spouse</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e131 ">The benefit recipient’s child</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e134 ">Person Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e137 ">A person account with details about the recipient’s child</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e131 ">The benefit recipient’s household</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e134 ">Business Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e137 ">A business account that represents the household</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e131 ">Details about the benefit recipient’s household</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e134 ">Party Relationship Group</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e137 ">A party relationship group whose type is Household and describes the business account as
              a household</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e131 ">The relationship between the benefit recipient’s household and its members</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e134 ">Account Contact Relationship</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e137 ">
              <p>Three account-contact relationships to define each individual’s role in the household:</p>
              <ul>
                <li>Recipient to business account</li>
                <li>Spouse to business account</li>
                <li>Child to business account</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e131 ">The relationships between the benefit recipient’s family members</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e134 ">Contact Contact Relationship</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e137 ">
              <p>Six contact-contact relationships:&nbsp;</p>
              <ul>
                <li>Recipient to spouse</li>
                <li>Recipient to child</li>
                <li>Spouse to recipient</li>
                <li>Spouse to child</li>
                <li>Child to recipient</li>
                <li>Child to spouse</li>
              </ul>
              <p style="margin-bottom:0;">Each contact-contact relationship is related to a party role relationship record
                that describes the relationship.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Example 3: A case participant, their household, their employer, and their household’s health insurance provider

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1049e274">Data</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1049e277">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1049e280">Record</th>
          </tr>
        </thead>
        <tbody id="group_membership_how_public_sector_solutions_models_groups_relationships__tbody_e4l_3jy_11c">
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e274 ">A case participant</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e277 ">Person Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e280 ">A person account with details about the case participant</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e274 ">The case participant’s household</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e277 ">Business Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e280 ">A business account that represents the household</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e274 ">Details about the case participant’s household</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e277 ">Party Relationship Group</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e280 ">A party relationship group whose type is Household and describes the business account
              as a household</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e274 ">The case participant’s employer</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e277 ">Business Account</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e280 ">A business account that represents the business</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e274 ">The relationship between the case participant and their employer</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e277 ">Account Contact Relationship</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e280 ">An account-contact relationship that connects the case participant’s person account to
              the employer’s business account and defines the participant’s role</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e274 ">The relationship between the case participant’s household and the household’s health
              insurance provider</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e277 ">Account Account Relationship</td>

            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d1049e280 ">
              <p>Two account-account relationships:&nbsp;</p>
              <ul>
                <li>Case participant’s household to health insurance provider</li>
                <li>Health insurance provider to case participant’s household</li>
              </ul>
              <p style="margin-bottom:0;">Each account-account relationship is related to a party role relationship record
                that describes the relationship.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Public Sector Developer Guide_: Group Memberships and Households Data Model](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/psc_data_model_party_relationship_groups.htm)