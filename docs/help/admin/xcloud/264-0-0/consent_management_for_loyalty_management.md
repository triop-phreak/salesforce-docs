---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b2ece112be7fe55a96f285f5e8a4545de08aecabe264b2337d965d974b9a0c9
title: Consent Management for Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/consent_management_for_loyalty_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.consent_management_for_loyalty_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d0633566ebceb640c43278b6d53882822fa24f81e93dccc1f2d5d698b55c72b
description: Honor and respect your customers’ wishes when they request only specific forms of contact from your company or opt-out of certain types of data-sharing. We provide details to help you determine the best way to comply with the data protection and privacy regulations that apply to your company.
products:
  - Loyalty Management
release: "264"
---
# Consent Management for Loyalty Management

Honor and respect your customers’ wishes when they request only specific forms of contact from your company or opt-out of certain types of data-sharing. We provide details to help you determine the best way to comply with the data protection and privacy regulations that apply to your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

Many data protection and privacy regulations require you and your company to honor people’s requests about how you use their data. We’ve listed a few of the regulations that are important to many companies collecting and processing their customers’ data.If you have customers or users who request specific methods of contact from your company, review these common requests and the procedures related to them.

- General Data Protection Regulation (GDPR), European Union
- California Consumer Privacy Act (CCPA), United States
- Canada’s Anti-Spam Law (CASL)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55537e81">Common Customer Request</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55537e84">Actions to Consider</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55537e87">Things to Consider</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d55537e81 ">My loyalty program member wants to opt out of phone and email communications.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d55537e84 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/articleView?id=sales.sales_core_manage_contacts.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Contacts</a>
            </p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d55537e87 ">
            <p>Delete information in these fields for customer records.</p>
            <ul>
              <li>Phone</li>

              <li>Mobile</li>

              <li>Email</li>

            </ul>
            <p>And in those records, select these options.</p>
            <ul>
              <li>Email Opt Out</li>

              <li>Do Not Call</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d55537e81 ">A customer in California asked us not to sell or transfer their data to third
            parties.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d55537e84 ">
            <p>
              <a href="https://help.salesforce.com/articleView?id=platform.individuals_setup_data_privacy.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Tracking and Storage of Certain Data Privacy
                Preferences</a>
            </p>
            <p>
              <a href="https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_consent.htm" target="_blank">Use the Consent API</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/articleView?id=xcloud.security_pe_overview.htm&amp;type=5&amp;language=en_US" target="_blank">Strengthen Your Data's Security with Shield Platform
                Encryption</a>
            </p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d55537e87 ">
            <p>Honor your customers' wishes when they request specific forms of contact from your company
              or opt-out of certain types of data-sharing. The data privacy fields help you track a wide
              range of opt-out and privacy preferences.</p>
            <p>To reduce the chances of inadvertently revealing sensitive information, encrypt fields
              that contain personal information using Shield Platform Encryption.</p>
            <p style="margin-bottom:0;">If any third-party integrations are within the scope of the request, pass the request
              along to those vendors.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d55537e81 ">A loyalty program member who lives in California canceled membership in the program,
            and asked us to delete their personal data.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d55537e84 ">
            <p>
              <a href="https://help.salesforce.com/articleView?id=platform.individuals_setup_data_privacy.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Tracking and Storage of Certain Data Privacy
                Preferences</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/articleView?id=xcloud.data_deletion_loyalty.htm&amp;type=5&amp;language=en_US" target="_blank">Data Deletion for Loyalty Management</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/articleView?id=xcloud.data_portability_loyalty.htm&amp;type=5&amp;language=en_US" target="_blank">Data Access and Export for Loyalty Management</a>
            </p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d55537e87 ">
            <p>Honor your customers' wishes when they request restricting or deleting their personal
              data. Look for customer data in other records, including Contact, Account, and Member.</p>
            <p>Offer customers an exported copy of their data before your company deletes it.</p>
            <p style="margin-bottom:0;">If any third-party integrations contain the customer’s personal data, ask those vendors to
              delete it. That way, you prevent the data from repopulating into Loyalty Management.</p>
          </td>

        </tr>
      </tbody>
    </table>