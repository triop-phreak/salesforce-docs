---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d40ba8c027f2bf7b4011637282945985b172d543b1aa2b8223ac2a1d38b60e8e
title: Fields in Party Consent Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/party_consent_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.party_consent_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d89226989a78f6ac0309e899b3024acc25f1f8e826df2d7fe87d61effbae8588
description: Represents consent preferences for an individual.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Fields in Party Consent Records

Represents consent preferences for an individual.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73924e56">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73924e59">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e56 ">Action</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e59 ">The action that the individual is consenting to, such as collecting data.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e56 ">Business Brand</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e59 ">Represents a unique brand for a business that belongs to a parent entity.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e56 ">Capture Contact Point Type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e59 ">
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
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e56 ">Capture Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e59 ">The date when consent was captured.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e56 ">Capture Source</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e59 ">The way you captured consent. For example, a website or online form.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e56 ">Double Consent Capture Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e59 ">The date when double opt-in was captured. Double opt-in is captured when the customer
            confirms for a second time that they want to give consent.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e56 ">Effective From</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e59 ">The date when consent starts.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e56 ">Effective To</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e59 ">The date when consent ends.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e56 ">Name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e59 ">The name of the contact point type consent record.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e56 ">Party</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e59 ">The record based on the Individual object you want to associate consent with.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e56 ">Party Role</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e59 ">The party role record that you want to associate this consent with.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e56 ">Privacy Consent Status</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73924e59 ">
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