---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c2903db7c52622af7744cda97d7d33d839af6481038b79188d5eff88744aa1e
title: Consent Management for Service Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/consent_management_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.consent_management_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b95a483075d478b234d3306ce88c97e5a033735c6b0b234e0829ddb912864331
description: Respect your customers’ requests to limit types and hours of contact. And honor customer wishes when they opt-out of certain types of data-sharing. We provide details to help you determine the best way to comply with the data protection and privacy regulations that apply to your company.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Consent Management for Service Cloud

Respect your customers’ requests to limit types and hours of contact. And honor customer wishes when they opt-out of certain types of data-sharing. We provide details to help you determine the best way to comply with the data protection and privacy regulations that apply to your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

Many data protection and privacy regulations require you and your company to honor people’s requests about how you use their data. We’ve listed a few of the regulations that are important to many companies collecting and processing their customers’ data.

- General Data Protection Regulation (GDPR), European Union
- California Consumer Privacy Act (CCPA), United States
- Canada’s Anti-Spam Law (CASL)

If you have customers or users who request specific methods of contact from your company, review these common requests and the procedures related to them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18867e72">Common Customer Request</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18867e75">Actions to Consider</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18867e78">Things to Consider</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e72 ">Some of my customers don’t want to receive calls or email messages from my
            company.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e75 ">
            <a href="https://help.salesforce.com/articleView?id=platform.deleting_fields.htm&amp;type=5&amp;language=en_US" target="_blank">Delete Fields</a>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e78 ">
            <p>Delete information in these fields for lead records.</p>
            <ul>
              <li>Phone</li>
              <li>Mobile</li>
              <li>Email</li>
              <li>Mailing address</li>
            </ul>
            <p>And in those records, select these options.</p>
            <ul>
              <li>Email Opt Out</li>
              <li>Do Not Call</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e72 ">A customer in California asked us not to share his personal data with other
            divisions and third parties.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e75 ">
            <a href="https://help.salesforce.com/articleView?id=sales.sales_core_manage_contacts.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Contacts</a>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e78 ">
            <p>It’s possible that your company stored your customer’s personal data in other
              areas of Salesforce.</p>
            <p style="margin-bottom:0;">If you shared your customer's personal data with other parties,
              ask them to honor the request and delete the customer’s personal data.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e72 ">
            <p>My customer doesn't want my company to contact her for any sales-related reasons,
              just customer service.</p>
            <p style="margin-bottom:0;">She specifically prohibits us from calling, sending email
              messages, and sending sales materials through the post.</p>
          </td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e75 ">
            <a href="https://help.salesforce.com/articleView?id=platform.deleting_fields.htm&amp;type=5&amp;language=en_US" target="_blank">Delete Fields</a>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e78 ">Ask your customer about which forms of communication she allows for customer
            service purposes, and retain the information specific to those forms. Consider
            deleting information related to the ways in which she prohibits contact.</td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e72 ">As a Field Service mobile app user, I want to control when Salesforce uses my
            mobile phone to track my location.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e75 ">
            <a href="https://help.salesforce.com/articleView?id=mfs_resource_tracking.htm&amp;language=en_US" target="_blank">Track Service Resources with
              Geolocation</a>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e78 ">Admins can turn geolocation tracking on and off for all Field Service mobile app
            users, and exclude specific individuals from geolocation tracking. Individual mobile
            users can also turn off location tracking for the mobile app from their phone’s
            operating system settings.</td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e72 ">My Field Service customer doesn’t want to provide signatures
            electronically.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e75 ">
            <a href="https://help.salesforce.com/articleView?id=service.fs_set_up_customer_reports.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Service
              Reports</a>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e78 ">To make field technicians aware of the customer’s request before they arrive,
            create a custom field on service appointments to identify customers that need hard
            copies of their service reports. </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e72 ">
            <p>I use Service Cloud Einstein.</p>
            <p style="margin-bottom:0;">My customer asked us to exclude his personal data
              from factoring into machine learning models. That’s because he doesn’t want us to
              generate predictions based on his personal data.</p>
          </td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e75 ">
            <ul>
              <li>
                <a href="https://help.salesforce.com/articleView?id=sf.einstein_sales_policy_excluded_from_predictions.htm&amp;language=en_US" target="_blank">Exclude People's Personal
                  Data from Modeling and Predictions</a>
              </li>

              <li>
                <a href="https://help.salesforce.com/articleView?id=platform.adding_fields.htm&amp;type=5&amp;language=en_US" target="_blank">Create Custom
                  Fields</a>
              </li>

            </ul>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e78 ">Let service agents exclude a case from the predictive model. Add a custom field
            on the Case object using the type Checkbox, and give it the API name
            <kbd>AI_HasOptedOutProfiling__c</kbd>.
          </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e72 ">My customer in California wants all the information he provided in one or more of
            his cases so he can share it with a third party.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e75 ">
            <a href="https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/exporting_data.htm" target="_blank">Export Data</a>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d18867e78 ">Consider which available data format best suits your customer’s needs. You can
            use Data Loader to download and share CSV files of a customer’s data. If the customer
            no longer wants you to keep the personal data you’ve collected, delete it. </td>

        </tr>
      </tbody>
    </table>