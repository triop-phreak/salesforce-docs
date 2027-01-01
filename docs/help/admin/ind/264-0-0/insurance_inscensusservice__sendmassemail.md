---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a336a4b27000ac1c2bedb87227234202152f7ddcd63bbc00a33692c3d78887b7
title: InsCensusService:sendMassEmail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservice__sendmassemail.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__sendmassemail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea8c800401ff083bb4dfa534436f13914f6993079e223721ecaaee03a4b298fe
description: Use this service to send emails to all members of a census. For example, you can use this service to send an invitation to enroll in a health insurance plan to all members of a customer's census.
products:
  - Insurance
release: "264"
---
# InsCensusService:sendMassEmail

Use this service to send emails to all members of a census. For example, you can use this service to send an invitation to enroll in a health insurance plan to all members of a customer's census.

Class: `InsCensusService`

Method: `sendMassEmail`

## How It Works

If both remote options are not null, the service queries the **contactId** for primary census members and sends an email to them using the email template. Note that the contact needs to be created beforehand and linked to the primary census member.

1. Takes a `censusId` as a parameter and uses it to get `contactIds` for all census members.
2. Finds the specified email template to construct the emails to be sent.
3. Emails all members of the census using their `contactIds`.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41957e99">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41957e105">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d41957e99 ">
              <p style="margin-bottom:0;">
                <code>censusId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41957e105 ">
              <p style="margin-bottom:0;">The Id of the census to be emailed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d41957e99 ">
              <p style="margin-bottom:0;">
                <code>emailTemplateName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41957e105 ">
              <p style="margin-bottom:0;">The name of an email template (previously loaded into Vlocity) that
                the service will use to construct the emails it sends.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not use an input JSON.

## Output JSON

The service doesn't return data in an output JSON.