---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd5f2625cb0d465b1065c1a08700b905eab3e56f9134a851c2ea691e8fc54ec0
title: How Financial Services Cloud Models Groups and Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_groups_and_household_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_groups_and_household_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60efd6249bbb1ce0abc09b9280a5b4f47487ca0afd34471e3f2d2847d9ec9712
description: In Financial Services Cloud, use party relationship groups to organize members under a single household and to connect related households or associated business accounts, such as the member’s lawyer, financial advisor, or health insurance provider.
products:
  - Financial Services
release: "264"
---
# How Financial Services Cloud Models Groups and Relationships

In Financial Services Cloud, use party relationship groups to organize members under a single household and to connect related households or associated business accounts, such as the member’s lawyer, financial advisor, or health insurance provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

The example here shows how to map a client, related household, and contacts by using the Party Relationship Group and other relevant objects in Financial Services Cloud.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93784e83">DATA</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93784e86">OBJECT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93784e89">RECORD</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e83 ">Client</td>

            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e86 ">Person Account</td>

            <td data-label="RECORD" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e89 ">A person account with details about the member</td>

          </tr>
          <tr class="">
            <td data-label="DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e83 ">Client’s household</td>

            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e86 ">Account AND Party Relationship Group</td>

            <td data-label="RECORD" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e89 ">A party relationship group whose type is Household and describes the account as
              a household</td>

          </tr>
          <tr class="">
            <td data-label="DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e83 ">The client’s spouse</td>

            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e86 ">Person Account</td>

            <td data-label="RECORD" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e89 ">A person account with details about the client’s spouse</td>

          </tr>
          <tr class="">
            <td data-label="DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e83 ">The client’s child</td>

            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e86 ">Person Account</td>

            <td data-label="RECORD" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e89 ">A person account with details about the client’s child</td>

          </tr>
          <tr class="">
            <td data-label="DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e83 ">The relationship between the client’s household and its members</td>

            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e86 ">Account Contact Relation</td>

            <td data-label="RECORD" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e89 ">
              <p>The account-contact relationships to define each individual’s role in the household: </p>
              <ul>
                <li>Client to business account</li>
                <li>Spouse to business account</li>
                <li> Child to business account</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e83 ">The relationships between the client’s family members</td>

            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e86 ">Contact Contact Relation</td>

            <td data-label="RECORD" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e89 ">
              <p>The contact-contact relationships:&nbsp;</p>
              <ul>
                <li>Client to spouse</li>
                <li>Client to child</li>
                <li>Spouse to client</li>
                <li>Spouse to child</li>
                <li>Child to client</li>
                <li>Child to spouse</li>
              </ul>
              <p style="margin-bottom:0;">Each contact-contact relationship is related to a party role relationship
                record that describes the relationship.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e83 ">The client’s lawyer</td>

            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e86 ">Contact</td>

            <td data-label="RECORD" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e89 ">A contact record with details about the lawyer</td>

          </tr>
          <tr class="">
            <td data-label="DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e83 ">The relationships between the client and the lawyer</td>

            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e86 ">Contact Contact Relation</td>

            <td data-label="RECORD" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e89 ">An contact-contact relationship that connects the client’s person account to
              the lawyer’s contact record and defines the participant’s role</td>

          </tr>
          <tr class="">
            <td data-label="DATA" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e83 ">The health insurance provider of the client’s household</td>

            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e86 ">Account</td>

            <td data-label="RECORD" class="slds-cell-wrap" style="vertical-align:top;" headers="d93784e89 ">A business account that represents the health insurance provider organization</td>

          </tr>
        </tbody>
      </table>