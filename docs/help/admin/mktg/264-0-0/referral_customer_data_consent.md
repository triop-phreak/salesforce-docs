---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f490e5dfaa44c99b66cae8b3b6a529e8284079d373dc91ebb9d3fbe25f2e2cb
title: Consent Management for Referral Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_customer_data_consent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_customer_data_consent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9ff4cfd79b158560c74b2e7b957da819407a2ac9f6469b64f23473de6a8ebcb
description: Honor and respect the wishes of your customers when they request only specific forms of contact from your company or when they opt out of certain types of data-sharing. We provide details to help you determine the best way to comply with the data protection and privacy regulations that apply to your company.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Consent Management for Referral Marketing

Honor and respect the wishes of your customers when they request only specific forms of contact from your company or when they opt out of certain types of data-sharing. We provide details to help you determine the best way to comply with the data protection and privacy regulations that apply to your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

Many data protection and privacy regulations require you and your company to honor people’s requests about how you use their data. Here are a few regulations that are important to many companies who collect and process customer data. If you have customers or users who request specific methods of contact from your company, review these common requests and the procedures related to them.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24751e87">Common Customer Request</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24751e90">Actions to Consider</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24751e93">Things to Consider</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d24751e87 ">An advocate wants to opt out of phone and email communications.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d24751e90 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=sales.sales_core_manage_contacts.htm&amp;language=en_US" target="_blank">Manage Contacts</a>
            </p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d24751e93 ">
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
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d24751e87 ">A friend referred by an advocate to the brand wants to opt out of phone and email
            communications.</td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d24751e87 ">An advocate in California asked us not to sell or transfer their data to third
            parties.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d24751e90 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=platform.individuals_setup_data_privacy.htm&amp;language=en_US" target="_blank">Set Up Tracking and Storage of Certain Data Privacy
                Preferences</a>
            </p>
            <p>
              <a href="https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_consent.htm" target="_blank">Use the Consent API</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview.htm&amp;language=en_US" target="_blank">Strengthen Your Data's Security with Shield
                Platform Encryption</a>
            </p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d24751e93 ">
            <p>Honor the wishes of your customers when they request specific forms of contact from your
              company or opt out of certain types of data-sharing. The data privacy fields help
              you track a wide range of opt-out and privacy preferences.</p>
            <p>To reduce the chances of inadvertently revealing sensitive information, encrypt the fields
              that contain personal information by using Shield Platform Encryption.</p>
            <p style="margin-bottom:0;">If any third-party integrations are within the scope of the request, pass the request
              along to those vendors.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d24751e87 ">A friend referred by an advocate to the brand asked us not to sell or transfer their
            data to third parties.</td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d24751e87 ">An advocate who lives in California opted out of a referral program and its promotions,
            and asked us to delete their personal data.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d24751e90 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=platform.individuals_setup_data_privacy.htm&amp;language=en_US" target="_blank">Set Up Tracking and Storage of Certain Data Privacy
                Preferences</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=mktg.referral_customer_data_delete.htm&amp;release=264.0.0&amp;type=5" title="Delete the personal data of customers when it’s necessary to comply with data protection and privacy regulations. Determine a plan of action for complying with the regulations that apply to your company.">Data Deletion for Referral Marketing</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=mktg.referral_customer_data_access_export.htm&amp;release=264.0.0&amp;type=5" title="When your customers request it, prepare and pack up the data that you received from them to comply with data protection and privacy regulations. Determine the best way to work toward complying with the regulations that apply to your company.">Data Access and Export for Referral
                Marketing</a>
            </p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d24751e93 ">
            <p>Honor the wishes of your customers when they request you to restrict or delete their
              personal data. Look for customer data in other records, including Contact, Account,
              and Loyalty Program Member.</p>
            <p>Offer customers an exported copy of their data before your company deletes it.</p>
            <p style="margin-bottom:0;">If any third-party integration contains the customer’s personal data, to prevent the data
              from repopulating into Referral Marketing, ask the vendor to delete it. That way,
              you prevent the data from repopulating into Referral Marketing.</p>
          </td>

        </tr>
      </tbody>
    </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip To learn how to manage customer consent for data related to advocates and their referred friends in Marketing Cloud Engagement, see [Consent Management for Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=xcloud.consent_management_marketing.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Consent Management: Track Customer Consent and Honor Opt-Out Requests](https://help.salesforce.com/s/articleView?id=xcloud.consent_management.htm&language=en_US)