---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc18639aeb69d7939b73ae13167483ac654fe610ab8790fcd31e84424ea98c2e
title: Data Deletion for Service Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_deletion_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_deletion_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac2281296459beab9a87e56cf64d3b6e81b7b1de525b4c68be9de60bac07744d
description: Delete customers’ personal data collected in customer service cases and other support records to comply with data protection and privacy regulations. We give you examples of common customer requests, so you can determine a plan to comply with the regulations that matter to you.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Data Deletion for Service Cloud

Delete customers’ personal data collected in customer service cases and other support records to comply with data protection and privacy regulations. We give you examples of common customer requests, so you can determine a plan to comply with the regulations that matter to you.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

Data protection and privacy regulations can require you to delete customers’ personal data when customers request it, or when it’s not necessary to keep. We’ve listed a few of the regulations that are important to many companies collecting and processing their customers’ data.

- General Data Protection Regulation (GDPR), European Union
- Personal Information Protection Act (PIPA), Japan
- Privacy Act, Australia

If you have customers or users who want the data that you’ve collected on them deleted, review these common requests and the procedures related to them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27994e57">Common Customer Request</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27994e59">Actions to Consider</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27994e61">Things to Consider</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e57 ">A customer in California is no longer associated with my company, and I want to
              delete her data.</td>
            <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e59 "><a href="https://help.salesforce.com/articleView?id=xcloud.basics_deleting_records.htm&amp;type=5&amp;language=en_US" target="_blank">Delete Records</a></td>
            <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e61 ">
              <p>In addition to deleting your customer’s contact records and cases, consider deleting:</p>
              <ul>
                <li>Any personal information in unindexed, free-text fields<p>A way to search for
                    personal information in unindexed fields is to export all Salesforce data, and
                    then search for the customer’s information.</p>
                </li>
                <li>Voicemail messages</li>
                <li>Calendar events</li>
              </ul>
              <p>And if you maintain a sandbox environment, refresh the environment afterward so
                that you remove that customer’s data from it.</p>
              <p style="margin-bottom:0;">If you subscribe to Service Cloud
                Einstein, deleting fields in a record doesn’t fully delete their content
                throughout the system. Consider deleting the record altogether, which deletes the
                record and its contents entirely. Then, create another record for your customer,
                but without the data you want deleted.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e57 ">A field service contractor, technician, or customer is no longer associated
              with my company, and I want to delete their data.</td>
            <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e59 "><a href="https://help.salesforce.com/articleView?id=fs_create_reports.htm&amp;language=en_US" target="_blank">Get Field Service
                Data</a></td>
            <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e61 ">
              <p>To find and remove all references to a customer, partner, or employee, perform
                a global search in Salesforce. After you identify the records that reference the
                person, you can manually edit or delete the records as needed.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Global search
                    isn’t supported on text fields for these field service objects.<ul>
                      <li dir="ltr">Address</li>
                      <li dir="ltr">Maintenance Plan</li>
                      <li dir="ltr">Product Item</li>
                      <li dir="ltr">Product Item Transaction</li>
                      <li dir="ltr">Time Sheet Entry</li>
                      <li dir="ltr">Work Order Line Item</li>
                      <li dir="ltr">Work Type</li>
                    </ul>
                    But you can create custom reports to search these types of
                    records.</div>
                </div>
              </div>
              <p>In Salesforce mobile apps, we store notifications and any
                personal data in them for 90 days.</p>
              <p>Keep in mind that editing personal data
                in user records doesn’t change the content that appears in those
                notifications.</p>
              <p style="margin-bottom:0;">Salesforce deletes notifications older than 90
                days.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e57 ">A customer with entitlement management is no longer associated with my company,
              and I want to delete their data.</td>
            <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e59 "><a href="https://help.salesforce.com/articleView?id=entitlements_impl_report.htm&amp;language=en_US" target="_blank">Report on
                Entitlements</a></td>
            <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e61 ">
              <p>To find and remove all references to a customer, partner, or employee, perform
                a global search in Salesforce. After you identify the records that reference the
                person, you can manually edit or delete the records as needed.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Global search
                    isn’t supported on text fields for these entitlement management objects.<ul>
                      <li>Entitlement</li>
                      <li>Service Contract</li>
                    </ul>
                    But you can view records of these types in standard reports.</div>
                </div>
              </div>
            </td>
          </tr>
          <tr class="">
            <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e57 ">A customer doesn’t want their emails stored in a case.</td>
            <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e59 "><a href="https://help.salesforce.com/articleView?id=xcloud.basics_deleting_records.htm&amp;type=5&amp;language=en_US" target="_blank">Delete Records</a></td>
            <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e61 ">Search and delete all email messages in a case.</td>
          </tr>
          <tr class="">
            <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e57 ">Someone tweets my company Twitter handle, or posts to our Facebook page, and it
              creates a case. A contact and account are also created with their Twitter handle or
              Facebook account. She wants nothing to do with my company and asked that I delete
              her personal data.</td>
            <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e59 "><a href="https://help.salesforce.com/articleView?id=xcloud.basics_deleting_records.htm&amp;type=5&amp;language=en_US" target="_blank">Delete Records</a></td>
            <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e61 ">To stop tweets and posts from automatically becoming cases, see <a href="https://help.salesforce.com/articleView?id=sf.social_customer_service_mod_setup.htm&amp;language=en_US" target="_blank">Enable Moderation for Social
                Customer Service</a></td>
          </tr>
          <tr class="">
            <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e57 ">Social Customer Service logs and error data include public profile data and
              content.</td>
            <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e59 "><a href="https://help.salesforce.com/articleView?id=xcloud.code_monitoring_debug_logs.htm&amp;type=5&amp;language=en_US" target="_blank">Monitor Debug
                Logs</a></td>
            <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e61 ">Log data is deleted automatically after 30 days.</td>
          </tr>
          <tr class="">
            <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e57 ">
              <p>Sometimes, records related to the data that customers want us to delete links
                to workflows and other data that we want to retain.</p>
              <p style="margin-bottom:0;">How do I avoid disrupting
                those workflows and creating other problems when I delete associated
                data?</p>
            </td>
            <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e59 "><a href="https://help.salesforce.com/articleView?id=sales.sales_core_manage_contacts.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Contacts</a></td>
            <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e61 ">
              <p>Check with your company’s legal counsel on options for making personal data in
                records obscure instead of deleting the records altogether.</p>
              <p>A way to make personal
                data obscure is to change details in the customer’s contact record. So in the
                record, you’d delete data in all its fields, except for the Account and Last Name
                fields, which are required.</p>
              <p style="margin-bottom:0;">And then for the Last Name field, you’d replace
                the customer’s name with something like <kbd>Deleted Contact</kbd> or
                <kbd>Forgotten Contact</kbd>.
              </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e57 ">A customer is no longer associated with my company and wants us to delete their
              voice call data and other personally identifiable information.</td>
            <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e59 "><a href="https://help.salesforce.com/articleView?id=service.voice_delete_data.htm&amp;type=5&amp;language=en_US" target="_blank">Delete Voice Call Customer
                Data</a></td>
            <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d27994e61 ">Search and delete voice call records, personal information, and call
              recordings.</td>
          </tr>
        </tbody>
      </table>