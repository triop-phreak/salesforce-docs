---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b19025736033c226812740daf3d7eea28ce8fa04cb584b648bd46ac80e87690
title: How Advocate Enrollments are Tracked in Referral Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_program_config_enrollment_explain.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_program_config_enrollment_explain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cde363163c922a4717b8db5ab68c76fc508998fad483c554e3dad992d25f5cc
description: Each time a referral program advocate or a customer joins a referral promotion, the enrollment is tracked by using a Transaction Journal record and a set of related records. An email is also sent to the enrolled advocates.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# How Advocate Enrollments are Tracked in Referral Marketing

Each time a referral program advocate or a customer joins a referral promotion, the enrollment is tracked by using a Transaction Journal record and a set of related records. An email is also sent to the enrolled advocates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Enroll Existing Referral Program Advocates

When a customer who is already an advocate of a referral program joins a referral promotion, these records are created:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24958e78">Record Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24958e81">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e78 ">Transaction Journal</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e81 ">
              <p>Tracks the activity where an advocate joins a referral promotion. The
                transaction journal is associated with:</p>
              <ul>
                <li>Advocate’s existing Loyalty Program Member and Contact records</li>
                <li>Promotion record</li>
                <li>Referral program record</li>
              </ul>
              <p style="margin-bottom:0;">The transaction journal is of type Referral and subtype Advocate
                Enrollment.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e78 ">Loyalty Program Member Promotion</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e81 ">Tracks the advocate’s participation in the referral promotion. The loyalty
              program member promotion is associated with the advocate’s existing Loyalty Program
              Member record and the promotion that the advocate joined.</td>

          </tr>
        </tbody>
      </table>

## Enroll Existing Customers

When a customer who isn’t an advocate of a referral program joins a referral promotion, these records are created:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24958e139">Record Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24958e142">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e139 ">Loyalty Program Member</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e142 ">Tracks the customer’s participation in the referral program as an advocate. The
              record is associated with the referral program record that the advocate is added to
              and the advocate’s existing contact record.</td>

          </tr>
          <tr class="">
            <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e139 ">Transaction Journal</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e142 ">
              <p>Tracks the activity where an advocate joins a referral promotion. The
                transaction journal is associated with:</p>
              <ul>
                <li>Advocate’s new Loyalty Program Member record and existing Contact record</li>
                <li>Promotion record</li>
                <li>Referral program record</li>
              </ul>
              <p style="margin-bottom:0;">The transaction journal is of type Referral and subtype Advocate
                Enrollment.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e139 ">Loyalty Program Member Promotion</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e142 ">Tracks the advocate’s participation in the referral promotion. The loyalty
              program member promotion is associated with the advocate’s new Loyalty Program
              Member record and the promotion that the advocate joined.</td>

          </tr>
        </tbody>
      </table>

## Enroll New Customers

When a new customer who doesn’t have a contact record in the org joins a referral promotion, these records are created:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24958e209">Record Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24958e212">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e209 ">Contact</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e212 ">Tracks the new customer’s sign-up as a customer of the brand.</td>

          </tr>
          <tr class="">
            <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e209 ">Loyalty Program Member</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e212 ">Tracks the customer’s participation in the referral program as an advocate. The
              loyalty program member is associated with the referral program that the advocate is
              added to and the advocate’s new contact record.</td>

          </tr>
          <tr class="">
            <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e209 ">Transaction Journal</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e212 ">
              <p>Tracks the activity where an advocate joins a referral promotion. The
                transaction journal is associated with:</p>
              <ul>
                <li>Advocate’s new Loyalty Program Member and Contact records</li>
                <li>Promotion record</li>
                <li>Referral program record</li>
              </ul>
              <p style="margin-bottom:0;">The transaction journal is of type Referral and subtype Advocate
                Enrollment.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e209 ">Loyalty Program Member Promotion</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d24958e212 ">Tracks the advocate’s participation in the referral promotion. The loyalty
              program member promotion is associated with the advocate’s new Loyalty Program
              Member record and the promotion that the advocate joined.</td>

          </tr>
        </tbody>
      </table>

## Send an Email to the Enrolled Advocate

If the marketing manager activated the Thank Advocates for Joining email for the referral promotion that the advocate joined, the email is automatically sent to the advocate after they join the promotion. The email contains the advocate’s unique referral link that they can share with their friends.

The Remind Advocates to Start Referring reminder email is sent to the advocates who didn’t refer their friends yet if the marketing manager also activated the reminder email. The reminder email is sent after a few days. The marketing manager decides the gap between the Thank Advocates for Joining email and the Remind Advocates for Joining email when they design the promotion.

## Choose How You Want to Enroll Advocates

Enroll new and existing customers and referral program advocates in a referral promotion in these ways:

- Refer A Friend widget—The admin can embed the widget on an Experience Cloud site or an external site. The widget also lets advocates send a referral email to their friends after they join the promotion.
- Advocate Enrollment business API—The admin or the developer can integrate the API with an external system where the brand’s customers or advocates can join the promotion.