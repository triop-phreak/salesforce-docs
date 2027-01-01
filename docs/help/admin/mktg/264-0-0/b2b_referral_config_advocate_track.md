---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62d8cc943d464b0764247c575b164ab761a35e22e7c5d9187dd716a014966629
title: How Advocate Enrollment are Tracked in B2B Referral Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/b2b_referral_config_advocate_track.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_config_advocate_track.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0031944761ee979ad0478dea8be1b2f7e80d9d9e31b5893e1f73e9546fce5dd6
description: Each time a referral program advocate or a partner joins a referral promotion, the enrollment is tracked by using a Transaction Journal record and a set of related records.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# How Advocate Enrollment are Tracked in B2B Referral Management

Each time a referral program advocate or a partner joins a referral promotion, the enrollment is tracked by using a Transaction Journal record and a set of related records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong>&nbsp;Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login. <a href="https://help.salesforce.com/s/articleView?id=sales.b2b_referral_prm.htm&amp;language=en_US" target="_blank">Learn more about Referral Marketing with Partner Ecosystem management.</a></td></tr></tbody></table>

## Enroll Existing Referral Program Advocates

When a customer who is already an advocate of a referral program joins a referral promotion, these records are created:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28795e96">RECORD TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28795e99">DETAILS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="RECORD TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e96 ">Transaction Journal</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e99 ">
              <p>Tracks the activity where an advocate joins a referral promotion. The transaction
                journal is associated with:</p>
              <ul>
                <li>Advocate’s existing Loyalty Program Member and Account records</li>

                <li>Promotion record</li>

                <li>Referral program record</li>

              </ul>
              <p style="margin-bottom:0;">The transaction journal is of type Referral and subtype Advocate Enrollment.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="RECORD TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e96 ">Loyalty Program Member Promotion</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e99 ">Tracks the advocate’s participation in the referral promotion. The loyalty
              program member promotion is associated with the advocate’s existing Loyalty Program
              Member record and the promotion that the advocate joined.</td>

          </tr>
        </tbody>
      </table>

## Enroll Existing Partners

When a partner who isn’t an advocate of a referral program joins a referral promotion, these records are created:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28795e166">RECORD TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28795e169">DETAILS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="RECORD TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e166 ">Loyalty Program Member</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e169 ">Tracks the partner’s participation in the referral program as an advocate. The
              record is associated with the referral program record that the advocate is added to
              and the advocate’s existing account record.</td>

          </tr>
          <tr class="">
            <td data-label="RECORD TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e166 ">Transaction Journal</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e169 ">
              <p>Tracks the activity where an advocate joins a referral promotion. The
                transaction journal is associated with:</p>
              <ul>
                <li>Advocate’s new Loyalty Program Member record and existing Account record</li>

                <li>Promotion record</li>

                <li>Referral program record</li>

              </ul>
              <p style="margin-bottom:0;">The transaction journal is of type Referral and subtype Advocate
                Enrollment.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="RECORD TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e166 ">Loyalty Program Member Promotion</td>

            <td data-label="DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e169 ">Tracks the advocate’s participation in the referral promotion. The loyalty
              program member promotion is associated with the advocate’s new Loyalty Program
              Member record and the promotion that the advocate joined.</td>

          </tr>
        </tbody>
      </table>

## Enroll New Partners

When a new customer who doesn’t have a contact record in the org joins a referral promotion, these records are created:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28795e240">Record Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28795e243">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e240 ">Account</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e243 ">Tracks the new partner’s enrollment as a partner of the brand.</td>

          </tr>
          <tr class="">
            <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e240 ">Loyalty Program Member</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e243 ">Tracks the partner’s participation in the referral program as an advocate. The
              loyalty program member is associated with the referral program that the advocate is
              added to and the advocate’s new contact record.</td>

          </tr>
          <tr class="">
            <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e240 ">Transaction Journal</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e243 ">
              <p>Tracks the activity where an advocate joins a referral promotion. The
                transaction journal is associated with:</p>
              <ul>
                <li>Advocate’s new Loyalty Program Member and Account records</li>

                <li>Promotion record</li>

                <li>Referral program record</li>

              </ul>
              <p style="margin-bottom:0;">The transaction journal is of type Referral and subtype Advocate
                Enrollment.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e240 ">Loyalty Program Member Promotion</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e243 ">Tracks the advocate’s participation in the referral promotion. The loyalty
              program member promotion is associated with the advocate’s new Loyalty Program
              Member record and the promotion that the advocate joined.</td>

          </tr>
        </tbody>
      </table>

## Enroll Advocates

You can use the Advocate Enrollment action to enroll partners as advocates in a referral promotion. The admin or the developer can add the action to an existing business process. The action is available for admins in Flow Builder, and developers can access it as an invocable action or from Apex.