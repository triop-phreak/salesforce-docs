---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ddc9bce66efe46a184df00545305d4d5d439c6ef6a95679e94b2a65e3e656e5
title: Fields in Contact Point Consent Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/contact_point_consent_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.contact_point_consent_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e83246d024ad7347decfd0e9649f81affa407e96ba055cfc372b2163126a3eb
description: Represents a customer's consent to be contacted via a specific contact point, such as an email address or phone number.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Fields in Contact Point Consent Records

Represents a customer's consent to be contacted via a specific contact point, such as an email address or phone number.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34276e56">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34276e59">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e56 ">Business Brand</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e59 ">Represents a unique brand for a business that belongs to a parent entity.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e56 ">Capture Contact Point Type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e59 ">
            <p>The contact point used to capture consent.</p>
            <ul>
              <li>Email</li>

              <li>Mailing Address</li>

              <li>Phone</li>

              <li>Social</li>

              <li>Web</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e56 ">Capture Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e59 ">The date when consent was captured.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e56 ">Capture Source</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e59 ">The way you captured consent. For example, a website or online form.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e56 ">Contact Point</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e59 ">The contact point record, such as for phone or email, that you want to associate this
            consent with.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e56 ">Data Use Purpose</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e59 ">The data use purpose record that you want to associate this consent with.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e56 ">Double Consent Capture Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e59 ">The date when double opt-in was captured. Double opt-in is captured when the customer
            confirms for a second time that they want to give consent.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e56 ">Effective From</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e59 ">The date when consent starts.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e56 ">Effective To</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e59 ">The date when consent ends.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e56 ">Engagement Channel Type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e59 ">ID of the engagement channel record through which the customer is consenting to be
            contacted.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e56 ">Party Role</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e59 ">The record, based on the individual object you want to associate consent with.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e56 ">Privacy Consent Status</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34276e59 ">
            <p>Whether the customer associated with this record agrees to this form of contact.</p>
            <ul>
              <li>Not Seen</li>
              <li>Seen</li>
              <li>Opt In</li>
              <li>Opt Out</li>
            </ul>
          </td>

        </tr>
      </tbody>
    </table>