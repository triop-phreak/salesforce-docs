---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0007a3ad63fe2c3ea8f2c4a51215e6d77e9577920057a8b9ea1050a7c57a26e8
title: What Is a Group in Financial Services Cloud?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_model_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c67cc1223dd14f1b8de0749ea9c6aa0804127fe9f316728d25f3b418894dd9c5
description: A group gives insight into a customer’s financial circles, such as a household with its family members and professional connections. A group provides an overall view of its members by rolling up their information. You can extend a group with custom fields and more.
products:
  - Financial Services
release: "264"
---
# What Is a Group in Financial Services Cloud?

A group gives insight into a customer’s financial circles, such as a household with its family members and professional connections. A group provides an overall view of its members by rolling up their information. You can extend a group with custom fields and more.

## How Is a Group Modeled in Financial Services Cloud?

A group is a type of account record that people and businesses can be related to through the account contact relationship object. Financial Services Cloud includes a group record type for households. Use the household group to relate people to a household, household members to external contacts, and a household to external contacts and accounts.

You create groups by adding a record type to the account object and mapping it to the custom metadata type of Group Record Type.

## What Is Group Membership in Financial Services Cloud?

The relationship between a group and a person or business is called group membership. Group membership defines the role of the member within the group. For example, Rachel Adams plays the role of a spouse in the Adams Household.

Group membership also defines whether:

- The member is the primary member of the group. The primary member is the person you contact first about things that affect the entire group.
- The group is the member’s primary group. This status defines which group the member’s information is rolled up in. Each person can only have one primary group, and the person’s information isn’t rolled up in any other group. You can also choose which information rolls up to the group. The options are any combination of:
    - Financial Accounts
    - Financial Goals
    - Events
    - Tasks
    - Assets and Liabilities
    - Referrals

## How Is Group Membership Modeled?

Group membership is modeled using the Account Contact Relationship object. Groups can have client (direct) and business (indirect) members.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d343811e94">Membership Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d343811e97">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d343811e100">Standard or Custom</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d343811e103">Represents</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d343811e106">Record Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Membership Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d343811e94 ">Direct (individual member)</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d343811e97 ">Account Contact Relationship</td>

            <td data-label="Standard or Custom" class="slds-cell-wrap" style="vertical-align:top;" headers="d343811e100 ">Standard</td>

            <td data-label="Represents" class="slds-cell-wrap" style="vertical-align:top;" headers="d343811e103 ">The membership of a person in a group (for example, a household).</td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d343811e106 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Membership Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d343811e94 ">Indirect (business member)</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d343811e97 ">Account Contact Relationship</td>

            <td data-label="Standard or Custom" class="slds-cell-wrap" style="vertical-align:top;" headers="d343811e100 ">Standard</td>

            <td data-label="Represents" class="slds-cell-wrap" style="vertical-align:top;" headers="d343811e103 ">
              <p>The membership of a business in a group, which occurs only when both these
                conditions are met:</p>
              <ul>
                <li>The business is related to a person in the group</li>
                <li>The business’s Add to Group flag is set</li>
              </ul>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d343811e106 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Account Contact Relationship is also used to hold details of one-to-one relationships between people and businesses.

#### See Also

- [Create and Configure Custom Record Types for Individuals and Groups](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_custom_record_type.htm&type=5&language=en_US)