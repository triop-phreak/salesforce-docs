---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1767b46d4923a9e8dd19766ba379e14359070d3a047bd4ee1a9ddbb3876981cb
title: Consent Management for NPSP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_consent_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_consent_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7b1534ec55616254de77f2c6595f25c243dfb9eea1d74cb71bda89a942aa488
description: Find out more about consent management.
products:
  - Nonprofit
release: "264"
---
# Consent Management for NPSP

Find out more about consent management.

- **[Consent Management for Your Product](https://help.salesforce.com/s/articleView?id=sfdo.npsp_consent_management.htm&release=264.0.0&type=5)**  
    Learn about consent management for NPSP. Various data protection and privacy laws, such as the GDPR, impose requirements around obtaining, maintaining, and withdrawing consent and otherwise honoring certain preferences of individuals in the processing of their personal information. We provide examples, considerations, and tips to help you determine ways to comply with constituent preferences around contact with, or from, your organizations.

## Consent Management for Your Product

Learn about consent management for NPSP. Various data protection and privacy laws, such as the GDPR, impose requirements around obtaining, maintaining, and withdrawing consent and otherwise honoring certain preferences of individuals in the processing of their personal information. We provide examples, considerations, and tips to help you determine ways to comply with constituent preferences around contact with, or from, your organizations.

When managing consent and certain other data privacy preferences, you may consider using Salesforce’s new [Individual object](https://help.salesforce.com/articleview?id=individuals_store_data_privacy.htm&type=0). The Individual object is neither pre-enabled in your system nor pre-configured to work with Salesforce.org applications, but you can enable and implement it using Salesforce customization tools. Whether and how best to utilize the Individual object for your organization is up to you. Salesforce.org will continue to evaluate the Individual object and how we may support it in future releases of our applications.

We offer the following examples of common requests and considerations to help you plan how best to honor constituent consent-related requests. These are only suggestions for your review, and not guaranteed steps for ensuring compliance with any legal rule.

Keep in mind that addressing constituent requests, including those provided for under the GDPR, can be challenging. A one-size-fits-all strategy may not always work, and you may need to adjust your approach when balancing organizational needs and legal obligations. For example, if exporting personal data to satisfy a GDPR data portability request may violate someone else’s rights, you might consider narrowing the fields in scope rather than exporting all data. If deleting personal data to satisfy a GDPR erasure request may conflict with other requirements around record preservation, you might consider anonymizing certain fields rather than wholesale deletion.

- No results are displayed if the predictive metrics fields are not populated.
- If the Don't Profile field is checked, then a yellow warning icon and a **Don't Profile** badge are displayed on the Predictive Metrics header when predictive metrics are loaded. The Don't Profile field is located on the individual record that the Contact is associated with and it ensures that the user's data is not used for future modeling.

As always, there are pros and cons to each approach, including legal and business impacts and risks, and you are responsible for your own compliance obligations in your use of the Salesforce Services and Salesforce.org applications. You should work with your advisors, including legal counsel, to determine whether you are covered under a legal requirement, and come up with a compliance plan that’s best for your organization.

Salesforce resources:

- [Store Customers’ Data Privacy Preferences](https://help.salesforce.com/articleview?id=individuals_store_data_privacy.htm&type=5)
- [Consent Management: Track Customer Consent](https://help.salesforce.com/articleview?id=consent_management.htm&type=5)
- [Enable Tracking and Storage of Certain Data Privacy Preferences](https://help.salesforce.com/articleview?id=individuals_setup_data_privacy.htm&type=5)
- [Best Practices for Tracking Data Privacy](https://help.salesforce.com/articleview?id=individuals_things_to_know_privacy_records.htm&type=5)
- [Consent Management for Marketing Cloud](https://help.salesforce.com/articleview?id=consent_management_marketing.htm&type=5)
- [Consent Management for Pardot](https://help.salesforce.com/articleview?id=consent_management_pardot.htm&type=5)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_important.png)

Important Remember to review both Salesforce Platform documentation AND Salesforce.org product-specific documentation. In addition to the information in this table, review:

- [Consent Management for Sales Cloud](https://help.salesforce.com/articleview?id=consent_management_sales.htm&type=5)
- [Consent Management for Salesforce Platform](https://help.salesforce.com/articleview?id=consent_management_platform.htm&type=5)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54233e193">Common Constituent Request</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54233e196">Actions to Consider</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54233e199">Things to Consider</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d54233e193 ">Some of your constituents don’t want to receive calls, emails, or postal mail from your organization.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d54233e196 ">
                <p>
                  <a href="https://help.salesforce.com/articleview?id=sales_core_manage_contacts.htm&amp;type=5" target="_blank">Manage Contacts</a>
                </p>
                <p>
                  <a href="https://help.salesforce.com/articleview?id=leads_manage_parent.htm&amp;type=5&amp;language=en_us" target="_blank">Manage Leads</a>
                </p>
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/articleview?id=basics_deleting_records.htm&amp;type=5" target="_blank">Delete Records</a>
                </p>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d54233e199 ">
                <p>You may consider deleting information in these Contact or Lead fields.</p>
                <ul>
                  <li>Phone</li>

                  <li>Home Phone</li>

                  <li>Other Phone</li>

                  <li>Mobile</li>

                  <li>Email</li>

                  <li>Mailing Address</li>

                  <li>Other Address</li>

                </ul>
                <p>NPSP also includes these custom email and phone fields and objects: </p>
                <ul>
                  <li>Personal Email</li>

                  <li>Work Email</li>

                  <li>Alternate Email</li>

                  <li>Matching Gift Email</li>

                  <li>Work Phone</li>

                  <li>Household Phone</li>

                  <li>Matching Gift Phone</li>

                  <li>Address Object</li>

                </ul>
                <p>For Contacts and Leads, consider these options:</p>
                <ul>
                  <li>Email Opt Out</li>

                  <li>Do Not Call</li>

                  <li>Do Not Contact</li>

                  <li>Volunteer Auto-Reminder Email Opt Out</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d54233e193 ">Some of your constituents don’t want to hear from your organization, unless they specifically opt in. </td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d54233e196 ">
                <p>
                  <a href="https://help.salesforce.com/articleview?id=sales_core_manage_contacts.htm&amp;type=5" target="_blank">Manage Contacts</a>
                </p>
                <p>
                  <a href="https://help.salesforce.com/articleview?id=leads_manage_parent.htm&amp;type=5&amp;language=en_us" target="_blank">Manage Leads</a>
                </p>
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/articleview?id=basics_deleting_records.htm&amp;type=5" target="_blank">Delete Records</a>
                </p>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d54233e199 ">
                <p>For Contacts and Leads, consider these options:</p>
                <ul>
                  <li>Email Opt Out</li>

                  <li>Do Not Call</li>

                  <li>Do Not Contact</li>

                </ul>
                <p>Consider deleting phone numbers, email addresses, and mailing addresses, unless your constituents give you consent to use them. Refrain from sending marketing materials.</p>
                <p style="margin-bottom:0;">Consider removing data from Salesforce standard Email and Phone fields.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d54233e193 ">A volunteer has requested that you do not store her email address and phone number.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d54233e196 ">
                <p>
                  <a href="https://help.salesforce.com/articleview?id=sales_core_manage_contacts.htm&amp;type=5" target="_blank">Manage Contacts</a>
                </p>
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/articleview?id=leads_manage_parent.htm&amp;type=5&amp;language=en_us" target="_blank">Manage Leads</a>
                </p>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d54233e199 ">
                <p>You may consider deleting information in fields that store your volunteer's email address and phone number.</p>
                <ul>
                  <li>Phone</li>

                  <li>Home Phone</li>

                  <li>Other Phone</li>

                  <li>Mobile</li>

                  <li>Email</li>

                  <li>Mailing Address</li>

                  <li>Other Address</li>

                </ul>
                <p>NPSP also includes these custom email and phone fields and objects: </p>
                <ul>
                  <li>Personal Email</li>

                  <li>Work Email</li>

                  <li>Alternate Email</li>

                  <li>Matching Gift Email</li>

                  <li>Work Phone</li>

                  <li>Household Phone</li>

                  <li>Matching Gift Phone</li>

                  <li>Address Object</li>

                </ul>
                <p style="margin-bottom:0;">Remind your volunteer that you won’t be able to contact her about volunteer opportunities.</p>
              </td>

            </tr>
          </tbody>
        </table>