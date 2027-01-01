---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21669916917f375952f9fe6271c8b7bac6f82f50056df38e13c0d6ba17f626fb
title: Fields in Contact Point Type Consent Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/contact_point_type_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.contact_point_type_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2c6b40dcf5246a280576705d187674f88483cfb7679d173838bf08f2070b96c
description: Contact point type consent records let you enter details about how a customer has agreed to be contacted by your company. For example, you can indicate that a customer consented to a specific contact point like email, but not phone calls and mail.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Fields in Contact Point Type Consent Records

Contact point type consent records let you enter details about how a customer has agreed to be contacted by your company. For example, you can indicate that a customer consented to a specific contact point like email, but not phone calls and mail.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d171155e58">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d171155e61">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e58 ">Business Brand</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e61 ">Represents a unique brand for a business that belongs to a parent entity.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e58 ">Capture Contact Point Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e61 ">
              <p>The contact point used to capture consent. </p>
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
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e58 ">Capture Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e61 ">The date when consent was captured.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e58 ">Capture Source</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e61 ">The way you captured consent. For example, a website or online form.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e58 ">Contact Point Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e61 ">
              <p>The contact method you want to apply consent to.</p>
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
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e58 ">Data Use Purpose</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e61 ">The data use purpose record that you want to associate this consent with.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e58 ">Double Consent Capture Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e61 ">Date when double opt-in was captured. Double opt-in is captured when the customer
              confirms for a second time that they want to give consent.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e58 ">Data Use Purpose</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e61 ">The data use purpose record that you want to associate this consent with.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e58 ">Effective From</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e61 ">The date when consent starts.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e58 ">Effective To</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e61 ">The date when consent ends.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e58 ">Engagement Channel Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e61 ">ID of the engagement channel record through which the customer is consenting to be
              contacted.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e58 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e61 ">The name of the contact point type consent record.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e58 ">Party</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e61 ">The record based on the Individual object you want to associate consent with.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e58 ">Party Role</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e61 ">The party role record that you want to associate this consent with.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e58 ">Privacy Consent Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171155e61 ">
              <p>Whether the individual associated with this record agrees to this form of contact.</p>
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