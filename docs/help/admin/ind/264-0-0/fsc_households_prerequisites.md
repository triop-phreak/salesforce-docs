---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32b767498fcb590efa35897414e3aaa1a57bc4548120ecbc8564f4e0e9727b47
title: Households Setup Reference by Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_households_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_households_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 214604b3eb38aff8a46283bbebf984e55f7a23061d4b4a49553f52e6074d124d
description: Review the differences in prerequisites and configuration settings between the Standard and Managed Package data models before setting up Households in your org.
products:
  - Financial Services
release: "264"
---
# Households Setup Reference by Data Model

Review the differences in prerequisites and configuration settings between the Standard and Managed Package data models before setting up Households in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

The Households feature supports both the Standard and Managed Package data models, and extends the existing capabilities available on both data models.

Existing Groups and Households feature requires a lengthy, multi-step setup process, with significant prerequisite data entry before users could create a household. The new configuration-driven Households setup consolidates this into a single Setup page. This streamlined approach preserves your existing data model while significantly reducing the time and effort required to get your users up and running.

## Supported Objects

The data model determines the objects used to create and manage households.

   
| Object | API Name | Standard | Managed Package |
| --- | --- | --- | --- |
| Account | Account | ✅ | ✅ |
| Contact | Contact | ✅ | ✅ |
| Account Contact Relationship | AccountContactRelation | ✅ | ✅ |
| Account Account Relationship | AccountAccountRelation | ✅ | NA |
| Account-Account Relationship | FinServ\_\_AccountAccountRelation\_\_c | NA | ✅ |
| Contact Contact Relationship | ContactContactRelation | ✅ | NA |
| Contact-Contact Relationship | FinServ\_\_ContactContactRelation\_\_c | NA | ✅ |
| Party Relationship Group (PRG) | PartyRelationshipGroup | ✅ | NA |
| Party Role Relationship | PartyRoleRelation | ✅ | NA |
| Reciprocal Role | FinServ\_\_ReciprocalRole\_\_c | NA | ✅ |

## Prerequisites - Feature Settings

This table lists the prerequisites for enabling the required features.

   
| Prerequisite Task | Purpose | Standard | Managed Package |
| --- | --- | --- | --- |
| Turn on the Households org pref | Enable the Households feature to configure a streamlined setup experience, helping users create and manage households with ease. | ✅ | ✅ |
| Turn on the Group Membership org pref | To extend the Group Membership and Households capabilities by enabling core relationship objects, including Account-Contact Relationship, Account-Account Relationship, Party Role Relationship, and Party Relationship Group. | ✅ | NA |
| Turn on Context Definitions | Create a context definition and map its nodes and attributes to the household configuration data that is used in the household creation workflow. | ✅ | ✅ |

## Prerequisites - Account and Contact Settings

This table lists the prerequisites for enabling Person Accounts and Contacts to Multiple Accounts.

   
| Prerequisite Task | Purpose | Standard | Managed Package |
| --- | --- | --- | --- |
| Turn on Person Accounts | Turn on person accounts to store information about individuals by combining certain account and contact fields into a single record. | ✅ | ✅ |
| Review Org Impact | Review the impact of turning on person accounts in your org. | ✅ | ✅ |
| Set up at least one record type for business accounts. | Before you turn on Person Accounts, create at least one record type for business accounts. After you complete the prerequisites and enable the setting, Salesforce automatically creates the Person Account record type. | ✅ | ✅ |
| Select profiles | Assign the Person Account record type to the selected profiles. | ✅ | ✅ |
| Set the Read permission on the Contact object to all the profiles with Read permission on the Account object | To ensure person account records open without permission errors. | ✅ | ✅ |
| Set Organization-Wide Sharing | Set the Organization-Wide default internal access to Controlled by Parent for contact records, or set it to Private both for account and contact records. Public Read on contact records isn't permitted. | ✅ | ✅ |
| Turn on Contacts to Multiple Accounts | To provide access to the Account Contact Relationship object, turn on Contacts to Multiple Accounts. | ✅ | ✅ |

## Prerequisites - Users and Permission Sets

This table lists the prerequisites for selecting users and assigning the required permission sets.

   
| Prerequisite Task | Purpose | Standard | Managed Package |
| --- | --- | --- | --- |
| Select the users to assign the required permission sets. | To extend the existing Groups and Household features. | ✅ | ✅ |

## Prerequisites - Roles and Relationships

This table lists the prerequisites for defining member roles and defining relationships between individuals, households, and groups.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d342243e575">Prerequisite Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d342243e578">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d342243e581">Standard</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d342243e584">Managed Package</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Prerequisite Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d342243e575 ">Select roles for members or add a role</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d342243e578 ">The Roles field on the Account Contact Relationship object is used to represent
              an individual’s relationship to a group or household. </td>

            <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d342243e581 ">✅</td>

            <td data-label="Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d342243e584 ">✅</td>

          </tr>
          <tr class="">
            <td data-label="Prerequisite Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d342243e575 ">Select relationships</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d342243e578 ">To define relationships between individuals or between households and
              groups.</td>

            <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d342243e581 ">
              <p>Use these fields from the Party Role Relationship object to define relationships.</p>
              <ul>
                <li>RoleName</li>

                <li>RelatedRoleName</li>

                <li>RelationshipObjectName</li>

              </ul>
            </td>

            <td data-label="Managed Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d342243e584 ">
              <p>Use these fields from the Reciprocal Role object to define relationships.</p>
              <ul>
                <li>Role</li>

                <li> InverseRole </li>

                <li>RecordType</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Household Configuration

Compare the household creation settings for the Standard and Managed Package data models.

   
| Task | Description | Standard | Managed Package |
| --- | --- | --- | --- |
| Configure Primary Member fields | Select the Person Account object fields to show when your users create an account for the primary member. | ✅ | ✅ |
| Configure member relationship fields | Select Account Contact Relationship fields to show when your users define a relationship between the primary member and the household. | ✅ | ✅ |
| Configure household account settings | Select the Account fields to show when users create a household. | ✅ | ✅ |
| Configure household account settings | Select the Party Relationship Group fields to show when users create a household. | ✅ | NA |
| Configure the record type | Select the record type that'll be used when users create a household. | Users can select from all the available record types associated with the Account object. | Users can select from all the available record types associated with the Group Record Type Mapper custom metadata type. |

## Actionable Relationship Center (ARC) Graphs

The prebuilt ARC graphs and templates are included with Households for both the Standard and Managed Package data models.

   
| ARC Graph Name | Description | Standard | Managed Package |
| --- | --- | --- | --- |
| Household Graph | This graph is included in the default household record page. | ✅ | NA |
| Household Graph for Managed Package | This graph is included on the default household record page and is part of the Git repository for the managed package. | NA | ✅ |