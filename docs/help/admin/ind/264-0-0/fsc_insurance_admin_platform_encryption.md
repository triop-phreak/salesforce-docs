---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48cf6a6607adeeeca605893e48a9a87d8b6fb8d9cfc65cba21d0d300ef5ede2b
title: Encrypt the Insurance Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_platform_encryption.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_platform_encryption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eaaa3ae35151ded7d7bd3208723b7f0c359865cf18631296a8a7565e69d5829f
description: Protect your policyholders’ sensitive information with Shield Platform Encryption. You can encrypt information about a range of events, milestones, insurance policies, claims, and related details with either probabilistic or deterministic encryption schemes.
products:
  - Financial Services
release: "264"
---
# Encrypt the Insurance Fields

Protect your policyholders’ sensitive information with Shield Platform Encryption. You can encrypt information about a range of events, milestones, insurance policies, claims, and related details with either probabilistic or deterministic encryption schemes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Insurance Fields to Encrypt">
      <caption>Insurance Fields to Encrypt</caption>
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164835e70">Object</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d164835e73">Fields You can Encrypt</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d164835e70 ">BusinessMilestone</td>

          <td data-label="Fields You can Encrypt" class="slds-cell-wrap" style="vertical-align:top;" headers="d164835e73 ">MilestoneName</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d164835e70 ">Claim</td>

          <td data-label="Fields You can Encrypt" class="slds-cell-wrap" style="vertical-align:top;" headers="d164835e73 ">
            <ul>
              <li>ClaimNumber</li>

              <li>IncidentSite</li>

              <li>ReportNumber</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d164835e70 ">CustomerProperty</td>

          <td data-label="Fields You can Encrypt" class="slds-cell-wrap" style="vertical-align:top;" headers="d164835e73 ">
            <ul>
              <li>Address</li>

              <li>LienHolderName</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d164835e70 ">IdentityDocument</td>

          <td data-label="Fields You can Encrypt" class="slds-cell-wrap" style="vertical-align:top;" headers="d164835e73 ">
            <ul>
              <li>Name</li>

              <li>ExpirationDate</li>

              <li>IssueDate</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d164835e70 ">InsurancePolicy</td>

          <td data-label="Fields You can Encrypt" class="slds-cell-wrap" style="vertical-align:top;" headers="d164835e73 ">
            <ul>
              <li>PolicyNumber</li>

              <li>ServicingOffice</li>

              <li>UniversalPolicyNumber</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d164835e70 ">PersonLifeEvent</td>

          <td data-label="Fields You can Encrypt" class="slds-cell-wrap" style="vertical-align:top;" headers="d164835e73 ">EventName</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d164835e70 ">SecuritiesHolding</td>

          <td data-label="Fields You can Encrypt" class="slds-cell-wrap" style="vertical-align:top;" headers="d164835e73 ">Name</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Which Standard Fields Can I Encrypt?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_standard_fields.htm&type=5&language=en_US)