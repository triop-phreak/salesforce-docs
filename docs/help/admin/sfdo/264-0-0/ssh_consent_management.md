---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e73e4a93d8a8b077633eee5c963f9b5e2aa0d9b0d11b7394af124da1f719074
title: Student Success Hub Content Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_consent_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_consent_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bc1519a0d3cdec3a90852e98a269768ecbe86eb51084eba1ca3570881c4d75a
description: Learn how consent management applies to Student Success Hub.
products:
  - Nonprofit
  - Education
release: "264"
---
# Student Success Hub Content Management

Learn how consent management applies to Student Success Hub.

- **[Consent Management for Your Product](https://help.salesforce.com/s/articleView?id=sfdo.ssh_consent_management.htm&release=264.0.0&type=5)**  
    Learn about consent management for Student Success Hub. Various data protection and privacy laws, such as the GDPR, impose requirements around obtaining, maintaining, and withdrawing consent and otherwise honoring certain preferences of individuals in the processing of their personal information. We provide examples, considerations, and tips to help you determine ways to comply with constituent preferences around contact with, or from, your organizations.

## Consent Management for Your Product

Learn about consent management for Student Success Hub. Various data protection and privacy laws, such as the GDPR, impose requirements around obtaining, maintaining, and withdrawing consent and otherwise honoring certain preferences of individuals in the processing of their personal information. We provide examples, considerations, and tips to help you determine ways to comply with constituent preferences around contact with, or from, your organizations.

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

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_important.png)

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
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32567e193">Common Constituent Request</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32567e196">Actions to Consider</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32567e199">Things to Consider</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d32567e193 ">A student doesn't want to receive calls, emails, or postal mail from your organization.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d32567e196 ">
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

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d32567e199 ">
                <p>You may consider deleting information in these Contact or Lead fields: </p>
                <ul>
                  <li>Phone</li>
                  <li>Home Phone</li>
                  <li>Other Phone</li>
                  <li>Mobile</li>
                  <li>Email</li>
                  <li>Mailing Address</li>
                  <li>Other Address</li>
                </ul>
                <p>Student Success Hub is built on the EDA framework, which also includes these custom email and phone fields and objects:</p>
                <ul>
                  <li>Alternate Email</li>
                  <li>University Email</li>
                  <li>Work Email</li>
                  <li>Work Phone</li>
                  <li>Address Object</li>
                </ul>
                <p>For Contacts and Leads, consider these options:</p>
                <ul>
                  <li>Email Opt Out</li>
                  <li>Do Not Call</li>
                  <li>Do Not Contact</li>
                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d32567e193 ">Some of your students don’t want to hear from your organization unless they specifically opt in.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d32567e196 ">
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

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d32567e199 ">
                <p>For Contacts and Leads, consider these options: </p>
                <ul>
                  <li>Email Opt Out</li>
                  <li>Do Not Call</li>
                  <li>Do Not Contact</li>
                </ul>
                <p>Consider deleting phone numbers, email addresses, and mailing addresses, unless your constituents give you consent to use them. Refrain from sending marketing materials.</p>
                <p style="margin-bottom:0;">Don’t forget to remove data from Salesforce standard Email and Phone fields as well.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d32567e193 ">A student has requested that you do not store his email address and phone number.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d32567e196 ">
                <p>
                  <a href="https://help.salesforce.com/articleview?id=sales_core_manage_contacts.htm&amp;type=5" target="_blank">Manage Contacts</a>
                </p>
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/articleview?id=leads_manage_parent.htm&amp;type=5&amp;language=en_us" target="_blank">Manage Leads</a>
                </p>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d32567e199 ">
                <p>You may consider deleting information in fields that store your student’s email address and phone number. Student Success Hub is built on the EDA framework, which also includes these custom email and phone fields and objects:</p>
                <ul>
                  <li>Alternate Email</li>
                  <li>University Email</li>
                  <li>Work Email</li>
                  <li>Work Phone</li>
                  <li>Address Object</li>
                </ul>
                <p style="margin-bottom:0;">Consider removing data from Salesforce standard Email and Phone fields as well.</p>
              </td>

            </tr>
          </tbody>
        </table>