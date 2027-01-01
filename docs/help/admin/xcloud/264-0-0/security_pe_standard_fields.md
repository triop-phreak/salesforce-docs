---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5a1afd40b3cc6450f8f1c8e58bce5130f052a6e953444a3e59a97bfbeb894f4
title: Which Standard Fields Can I Encrypt?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_standard_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_standard_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 065b4a7ae68c3ee2eda5b656aef3969f13f872d0be27660a0527c6d00c95f7a2
description: With field-level encryption, you can encrypt certain fields that you select on standard and custom objects. With some exceptions, encrypted fields work normally throughout the Salesforce user interface, business processes, and APIs. If you use Database Encryption, all standard fields are encrypted.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Which Standard Fields Can I Encrypt?

With field-level encryption, you can encrypt certain fields that you select on standard and custom objects. With some exceptions, encrypted fields work normally throughout the Salesforce user interface, business processes, and APIs. If you use Database Encryption, all standard fields are encrypted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This page is about Shield Platform Encryption, not Classic Encryption. [What's the difference?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_vs_classic_encryption.htm&type=5&language=en_US)

When you encrypt a field, existing values aren’t encrypted immediately. Values are encrypted only after they’re touched or after they’re synchronized with the latest encryption policy. Synchronize existing data with your policy from Setup on the Encryption Statistics page.

If you configure fields for encryption using FLE when Database Encryption is on, the field encryption happens first.

## Compatible Standard Fields

You can encrypt the contents of these standard field types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e109">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e112">Fields</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e115">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Account Participant</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Comments</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">The Account Participant object is available in select Salesforce Industries
              products.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Accounts</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Account Name</p>
              <p>Account Site</p>
              <p>Billing Address (encrypts Billing Street and Billing City)</p>
              <p>Description</p>
              <p>Fax</p>
              <p>Phone</p>
              <p>Shipping Address (encrypts Shipping Street and Shipping City)</p>
              <p style="margin-bottom:0;">Website</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">If you enabled Person Accounts, certain account and contact fields are combined
              into one record. In that case, you can enable encryption for a different set of
              Account fields.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Accounts with Person Accounts enabled</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Account Name</p>
              <p>Account Site</p>
              <p>Assistant</p>
              <p>Assistant Phone</p>
              <p>Billing Address (encrypts Billing Street and Billing City)</p>
              <p>Description</p>
              <p>Email</p>
              <p>Fax</p>
              <p>Home Phone</p>
              <p>Mailing Address (encrypts Mailing Street and Mailing City)</p>
              <p>Mobile</p>
              <p>Other Address (encrypts Other Street and Other City)</p>
              <p>Other Phone</p>
              <p>Phone</p>
              <p>Shipping Address (encrypts Shipping Street and Shipping City)</p>
              <p>Title</p>
              <p style="margin-bottom:0;">Website</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">Custom fields selected for encryption on the Contact object are also encrypted
              on the Account object. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_custom_fields.htm&amp;release=264.0.0&amp;type=5" title="With field-level encryption (FLE), you can apply Shield Platform Encryption to the contents of certain custom field types. If you use Database Encryption, all custom fields are encrypted.">Which Custom Fields Can I Encrypt?</a></td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Activity</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Description (encrypts Event—Description and Task—Comment)</p>
              <p style="margin-bottom:0;">Subject (encrypts Event—Subject and Task—Subject)</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">Selecting an Activity field encrypts that field on standalone events, event
              series (Lightning Experience), and recurring events (Salesforce Classic).</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">AI Natural Language Process Chunk Result</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Additional Information</p>
              <p style="margin-bottom:0;">Response</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">AI Natural Language Process Result</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Additional Information</p>
              <p style="margin-bottom:0;">Response</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Applicant</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Birth Date</p>
              <p>Email</p>
              <p>First Name</p>
              <p>Last Name</p>
              <p>Middle Name</p>
              <p>Phone</p>
              <p>Prefix</p>
              <p>Suffix</p>
              <p>Business Entity Name</p>
              <p style="margin-bottom:0;">Unique Reference Number</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Application Form</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p style="margin-bottom:0;">Submission Date</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Application Form Participant</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Comment</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Application Form Product Participant</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Comment</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Assessment Question Response </td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Choice Value</p>
              <p>Date Value</p>
              <p>Date Time Value</p>
              <p>Response Text</p>
              <p style="margin-bottom:0;">Response Value</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Authorization Form</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Name</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Authorization Form Consent</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Name</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Authorization Form Data Use</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Name</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Authorization Form Text</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Name</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Business License</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Identifier</td>

            <td data-label="Notes" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d178546e115 ">Emergency Response Management for Public Sector standard objects
              and fields are available to users who have the Emergency Response for Public Sector
              permission set license.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Business License Application</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Site Address (encrypts Site Street and Site City)</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Business Profile</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Business Operating Name</p>
              <p style="margin-bottom:0;">Business Tax Identifier</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Cases</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Description</p>
              <p>Subject</p>
              <p style="margin-bottom:0;">Rich Text Area for Case
                Description</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Case Comments</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Body (including internal comments)</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Chat Transcript</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Body</p>
              <p style="margin-bottom:0;">Supervisor Transcript Body</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">Before you can apply encryption to Chat fields, add the Supervisor Transcript
              Body field to the LiveChatTranscript record home layout.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Contact Point Address</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Address</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Contact Point Email</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Email address</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Contact Point Phone</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Telephone number</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Contacts</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Assistant</p>
              <p>Assistant Phone</p>
              <p>Description</p>
              <p>Email</p>
              <p>Fax</p>
              <p>Home Phone</p>
              <p>Mailing Address (encrypts Mailing Street and Mailing City)</p>
              <p>Mobile</p>
              <p>Name (encrypts First Name, Middle Name, and Last Name)</p>
              <p>Other Address (encrypts Other Street and Other City)</p>
              <p>Other Phone</p>
              <p>Phone</p>
              <p style="margin-bottom:0;">Title</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">When the Person object is enabled, Custom fields selected for encryption on the
              Contact object are also encrypted on the Account object. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_custom_fields.htm&amp;release=264.0.0&amp;type=5" title="With field-level encryption (FLE), you can apply Shield Platform Encryption to the contents of certain custom field types. If you use Database Encryption, all custom fields are encrypted.">Which Custom Fields Can I
                Encrypt?</a></td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Contracts</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Billing Address (encrypts Billing Street and Billing City)</p>
              <p style="margin-bottom:0;">Shipping Address (encrypts Shipping Street and Shipping City)</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Conversation Context Entry</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Key</p>
              <p style="margin-bottom:0;">Value</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Conversation Entry</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Message</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Conversation Participant</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Participant Display Name</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Course Offering</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Name</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">Emergency Response Management for Public Sector standard objects and fields are
              available to users who have the Emergency Response for Public Sector permission set
              license.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Party Credit Profile</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Bureau Reported First Name</p>
              <p>Bureau Reported Last Name</p>
              <p>Bureau Reported Identification Number</p>
              <p style="margin-bottom:0;">Bureau Reported Date of Birth</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Party Credit Profile Alert</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Description</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Party Credit Profile Inquiry</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Inquiry Date</p>
              <p style="margin-bottom:0;">Inquirer Name</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Party Credit Profile Financial Account</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Account Number</p>
              <p>Lender Name</p>
              <p>Opening Date</p>
              <p>Closing Date</p>
              <p style="margin-bottom:0;">Reporting Date</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Party Credit Profile Financial Account Activity</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Payment Year</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Custom Objects</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Name</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Email Messages</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>From Name</p>
              <p>From Name</p>
              <p>To Address</p>
              <p>CC Address</p>
              <p>BCC Address</p>
              <p>Subject</p>
              <p>Text Body</p>
              <p>HTML Body</p>
              <p style="margin-bottom:0;">Headers</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">If you use Email-to-Case, these fields are also encrypted on the customer
              emails that generate cases.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Email Message Relations</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Relation Address</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Flow Orchestration Work Item</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Screen Flow Inputs</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Identity Document</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Document Number</p>
              <p>Expiration Date</p>
              <p style="margin-bottom:0;">Issue Date</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Individual</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Name</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">The Individual object is available only if you enable the setting to make data
              protection details available in records.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Leads</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Address (Encrypts Street and City)</p>
              <p>Company</p>
              <p>Description</p>
              <p>Email</p>
              <p>Fax</p>
              <p>Mobile</p>
              <p>Name (Encrypts First Name, Middle Name, and Last Name)</p>
              <p>Phone</p>
              <p>Title</p>
              <p style="margin-bottom:0;">Website</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">List Emails</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>From Name</p>
              <p>From Address</p>
              <p style="margin-bottom:0;">Reply To Address</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">List Email Sent Results</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Email</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Loan Applicant</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Loan Applicant Name</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Loan Applicant Address</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Residence Address</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Messaging End User</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Messaging Platform Key</p>
              <p>Name</p>
              <p style="margin-bottom:0;">Profile Picture URL</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">OCR Document Scan Result</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Extracted Values</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">OCR Scan Result Template Mapping</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Mapped Fields</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Opportunities</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Description</p>
              <p>Next Step</p>
              <p style="margin-bottom:0;">Opportunity Name</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Opportunity Participant</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Comments</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">The Opportunity Participant object is available in select Salesforce Industries
              products.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Party Profile Participant</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Comment</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Payment Instrument</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Bank Account Name</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Public Complaint</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Business Address</p>
              <p>Business Name</p>
              <p>Email</p>
              <p>First Name</p>
              <p>Last Name</p>
              <p style="margin-bottom:0;">Mobile Number</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">Emergency Response Management for Public Sector standard objects and fields are
              available to users who have the Emergency Response for Public Sector permission set
              license.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Recommendations</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Description</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Referral</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Client Email</p>
              <p>Client Name</p>
              <p>Client Phone</p>
              <p>Provider Email</p>
              <p>Provider Name</p>
              <p>Provider Phone</p>
              <p>Referrer Email</p>
              <p>Referrer Name</p>
              <p style="margin-bottom:0;">Referrer Phone</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Regulatory Code Violation</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Corrective Action Description</p>
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">Emergency Response Management for Public Sector standard objects and fields are
              available to users who have the Emergency Response for Public Sector permission set
              license.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Service Appointments</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Address (Encrypts Street and City)</p>
              <p>Description</p>
              <p style="margin-bottom:0;">Subject</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Social Persona</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Bio</p>
              <p>Profile URL</p>
              <p>Provider External Picture URL</p>
              <p style="margin-bottom:0;">Real Name</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">Before you can apply encryption to Social Persona fields, make sure that Social
              Customer Service is enabled and connected to a Marketing Cloud Engagement social
              service.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Social Post</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Attachment URL</p>
              <p>Headline</p>
              <p>Message</p>
              <p>Post URL</p>
              <p style="margin-bottom:0;">Social Handle</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">Before you can apply encryption to Social Post fields, make sure that Social
              Customer Service is enabled and connected to a Marketing Cloud Engagement social
              service.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Survey Question Response</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Date Value</p>
              <p>Date Time Value</p>
              <p>Choice Value</p>
              <p style="margin-bottom:0;">Response Value</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Training Course</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Description</p>
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">Emergency Response Management for Public Sector standard objects and fields are
              available to users who have the Emergency Response for Public Sector permission set
              license.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">User</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Email</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Utterance Suggestion</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Utterance</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Video Call</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Description</p>
              <p>End Date Time</p>
              <p>Start Date Time</p>
              <p style="margin-bottom:0;">Vendor Meeting Uuid</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Video Call Participant</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Email</p>
              <p>Join Date Time</p>
              <p style="margin-bottom:0;">Leave Date Time</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Violation Enforcement Action</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">Description</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">Emergency Response Management for Public Sector standard objects and fields are
              available to users who have the Emergency Response for Public Sector permission set
              license.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Voice Call</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>FromPhoneNumber</p>
              <p style="margin-bottom:0;">ToPhoneNumber</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Web Quote</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Introduction</p>
              <p>Notes</p>
              <p>Ship to City</p>
              <p>Ship to Country</p>
              <p>Ship to Name</p>
              <p>Ship to Postal Code</p>
              <p>Ship to State</p>
              <p>Ship to Street</p>
              <p>Description</p>
              <p style="margin-bottom:0;">Product Code</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Work Orders</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Address (Encrypts Street and City)</p>
              <p>Description</p>
              <p style="margin-bottom:0;">Subject</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e109 ">Work Order Line Items</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e112 ">
              <p>Address (Encrypts Street and City)</p>
              <p>Description</p>
              <p style="margin-bottom:0;">Subject</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e115 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Compatible Automotive Cloud Fields

Automotive Cloud standard objects and fields are available to users who have the Automotive Foundation User and the Vehicle and Asset Finance permission sets.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e1490">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e1493">Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1490 ">Financial Account</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1493 ">
              <p>Financial Account Number</p>
              <p style="margin-bottom:0;">Name</p>
            </td>

          </tr>
        </tbody>
      </table>

## Compatible Health Cloud Fields

Health Cloud standard objects and fields are available to users who have the Health Cloud Platform permission set license.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Deterministic encryption is unavailable for long text fields and fields that have Notes in the name.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e1542">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e1545">Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1542 ">Care Plan Template Problem</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1545 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1542 ">Care Program Enrollee</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1545 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1542 ">Care Program Enrollee Product </td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1545 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1542 ">Care Program Provider</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1545 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1542 ">Care Request</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1545 ">
              <p>Admission Notes</p>
              <p>Disposition Notes</p>
              <p>Facility Record Number</p>
              <p>First Reviewer Notes</p>
              <p>Medical Director Notes</p>
              <p>Member Date Of Birth</p>
              <p>Member First Name</p>
              <p>Member Last Name</p>
              <p>Member ID</p>
              <p>Member Group Number</p>
              <p>Resolution Notes</p>
              <p style="margin-bottom:0;">Root Cause Notes</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1542 ">Care Request Drug</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1545 ">Prescription Number</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1542 ">Care Specialty</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1545 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1542 ">Contact Encounter</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1545 ">Name</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1542 ">Coverage Benefit</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1545 ">
              <p>Benefit Notes</p>
              <p>Coinsurance Notes</p>
              <p>Copay Notes</p>
              <p>Deductible Notes</p>
              <p>Lifetime Maximum Notes</p>
              <p>Name</p>
              <p>Out-of-Pocket Notes</p>
              <p style="margin-bottom:0;">Source System Identifier</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1542 ">Coverage Benefit Item</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1545 ">
              <p>Coverage Level</p>
              <p>Notes</p>
              <p>Service Type</p>
              <p>Service Type Code</p>
              <p style="margin-bottom:0;">Source System Identifier</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1542 ">Healthcare Provider Specialty</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1545 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1542 ">Healthcare Provider Treated Condition</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1545 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1542 ">Member Plan</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1545 ">
              <p>Affiliation</p>
              <p>External Identifier</p>
              <p>Group Number</p>
              <p>Issuer Number</p>
              <p>Member Number</p>
              <p>Name</p>
              <p>Primary Care Physician</p>
              <p style="margin-bottom:0;">Source System Identifier</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1542 ">Purchaser Plan</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1545 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

          </tr>
        </tbody>
      </table>

## Compatible Financial Services Cloud Fields

Financial Services Cloud standard objects and fields are available to users who have Financial Services Cloud enabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e1831">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e1834">Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Application Form Seller Item</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">
              <p>Vehicle Identification Number</p>
              <p>Engine Number</p>
              <p>Vehicle Registration Number</p>
              <p>PropertyAddress</p>
              <p>Scheduled Delivery Date</p>
              <p>Property UnitI dentifier</p>
              <p>Make</p>
              <p>Model</p>
              <p style="margin-bottom:0;">Trim</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Application Form Vendor Product</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">Address</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Custom Object Participant</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">Comments</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Financial Account Participant</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">Comments</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Financial Deal</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">
              <p>Description</p>
              <p>Financial Deal Code</p>
              <p style="margin-bottom:0;">Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Financial Deal Asset</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">Address</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Financial Deal Bid</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">Bid Round</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Financial Deal Interaction</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">Comment</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Financial Deal Interaction Summary</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">Comment</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Interaction</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">
              <p>Description</p>
              <p style="margin-bottom:0;">Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Interaction Attendee</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">Email Address</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Interaction Summary</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">
              <p>Meeting Notes</p>
              <p>Next Steps</p>
              <p style="margin-bottom:0;">Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Interaction Related Account</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">Comment</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Interaction Summary</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">
              <p>Next Steps</p>
              <p>Meeting Notes</p>
              <p style="margin-bottom:0;">Title</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Interaction Summary Discussed Account</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">Comment</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Party Financial Asset Lien</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">
              <p>Lien Holder</p>
              <p style="margin-bottom:0;">Maturity Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Party Financial Liability</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">
              <p>Start Date</p>
              <p>Term</p>
              <p>Lender</p>
              <p style="margin-bottom:0;">Liability Account Identifier</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Party Profile</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">
              <p>Name</p>
              <p>Full Name</p>
              <p>First Name</p>
              <p>Middle Name</p>
              <p>Last Name</p>
              <p>Party Identification Name</p>
              <p>Primary Identifier</p>
              <p>Business Entity Name</p>
              <p>Primary Identification Name</p>
              <p style="margin-bottom:0;">Primary Identifier</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1831 ">Payment Mandate</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e1834 ">
              <p>Mandate Submission Date</p>
              <p>Mandate End Date</p>
              <p>Mandate Internal Identifier</p>
              <p>Mandate External Identifier</p>
              <p>Mandate Effective Date</p>
              <p>Bank Account Number</p>
              <p>Bank Routing Number</p>
              <p>Disbursement Address</p>
              <p style="margin-bottom:0;">Bank Branch Address</p>
            </td>

          </tr>
        </tbody>
      </table>

## Compatible Grantmaking Fields

Grantmaking standard objects and fields are available to users who have Grantmaking enabled.

 
| Object | Fields |
| --- | --- |
| Budget Participant | Comments |
| Funding Award Participant | Comments |
| Funding Opportunity Participant | Comments |
| Individual Application Participant | Comments |
| Individual Application Task Participant | Comments |

## Compatible Insurance for Financial Services Cloud Fields

Insurance for Financial Services Cloud standard objects and fields are available to users who have Financial Services Cloud enabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e2246">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e2249">Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2246 ">Business Milestone</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2249 ">
              <p>Milestone Description</p>
              <p style="margin-bottom:0;">Milestone Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2246 ">Claim</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2249 ">
              <p>Claim Number</p>
              <p>Incident Site</p>
              <p style="margin-bottom:0;">Report Number</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2246 ">Customer Property</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2249 ">
              <p>Address</p>
              <p style="margin-bottom:0;">Lien Holder Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2246 ">Insurance Policy</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2249 ">
              <p>Policy Number</p>
              <p>Servicing Office</p>
              <p style="margin-bottom:0;">Universal Policy Number</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2246 ">Person Life Event</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2249 ">
              <p>Event Description</p>
              <p style="margin-bottom:0;">Event Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2246 ">Securities Holding</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2249 ">Name</td>

          </tr>
        </tbody>
      </table>

## Compatible Life Sciences Cloud for Customer Engagement Fields

Life Sciences Cloud for Customer Engagement standard objects and fields are available to users who have Life Sciences Cloud for Customer Engagement enabled.

 
| Object | Fields |
| --- | --- |
| Provider Activity Goal Limit | Source System Identifier |

## Compatible Loyalty Management Fields

Loyalty Management standard objects and fields are available to users who have Loyalty Management enabled.

 
| Shield Platform Encryption Supported Objects | Fields |
| --- | --- |
| Loyalty Program Group Member Relationship | Member Name |

## Compatible Nonprofit Cloud Fields

Nonprofit Cloud standard objects and fields are available to users who have Nonprofit Cloud features enabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e2454">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e2457">Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2454 ">Gift Entry</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2457 ">
              <p>City</p>
              <p>Country</p>
              <p>Email</p>
              <p>Expiry Month</p>
              <p>Expiry Year</p>
              <p>First Name</p>
              <p>Home Phone</p>
              <p>Last 4</p>
              <p>Last Name</p>
              <p>Mobile Phone</p>
              <p>Organization Name</p>
              <p>State/Province</p>
              <p style="margin-bottom:0;">Street</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2454 ">Payment Instrument</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2457 ">Bank Account Number</td>

          </tr>
        </tbody>
      </table>

## Compatible Process Compliance Navigator Fields

Process Compliance Navigator standard objects and fields are available to users who have Process Compliance Navigator enabled.

 
| Object | Fields |
| --- | --- |
| Business Operations Process Participant | Comments |
| Compliance Control Participant | Comments |
| Compliance Policy Participant | Comments |
| Validation Procedure Participant | Comments |
| Regulation Participant | Comments |

## Compatible Public Sector Solution Fields

Public Sector Solutions standard objects and fields are available to users who have Public Sector Solutions features enabled.

 
| Object | Fields |
| --- | --- |
| Application Form Evaluation Participant | Comments |
| Case Proceeding Participant | Comments |
| Complaint Participant | Comments |
| Recruitment Requisition Participant | Comments |

## Compatible Salesforce CPQ Fields

Salesforce CPQ standard objects and fields are available to users who have the Salesforce CPQ permission set license.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e2692">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e2695">Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2692 ">Lookup Data</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2695 ">Lookup Data</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2692 ">Process Input Value</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2695 ">Value</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2692 ">Quote</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2695 ">
              <p>Bill To City</p>
              <p>Bill To Country</p>
              <p>Bill To Name</p>
              <p>Bill To Postal Code</p>
              <p>Bill To State</p>
              <p>Bill To Street</p>
              <p>Introduction</p>
              <p>Notes</p>
              <p>Ship To City</p>
              <p>Ship To Country</p>
              <p>Ship To Name</p>
              <p>Ship To Postal Code</p>
              <p>Ship To State</p>
              <p style="margin-bottom:0;">Ship To Street</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2692 ">Quote Template</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2695 ">Company Name</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2692 ">Quote Term</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2695 ">Body</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2692 ">Tax Exemption Certificate</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2695 ">
              <p>Certificate Number</p>
              <p>Country</p>
              <p>County</p>
              <p>Exempt Company Name</p>
              <p>Notes</p>
              <p>Postal Code</p>
              <p>State</p>
              <p>Street Address</p>
              <p style="margin-bottom:0;">Street Address_2</p>
            </td>

          </tr>
        </tbody>
      </table>

## Compatible Workplace Command Center Fields

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e2853">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e2856">Fields</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178546e2859">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2853 ">Employee
            </td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2856 ">
              <p>Alternate Email</p>
              <p>Email</p>
              <p>First Name</p>
              <p>Home Address</p>
              <p>Home Phone</p>
              <p>Last Name</p>
              <p>Middle Name</p>
              <p>Preferred First Name</p>
              <p style="margin-bottom:0;">Work Phone</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d178546e2859 ">To enable encryption on the Employee object, contact Salesforce Customer
              Support.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Manage Field-Level Encryption from Setup](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_set_up_field_level_encryption.htm&release=264.0.0&type=5 "Set up and maintain your Field-Level Encryption (FLE) policy from the Encryption Settings page in Setup. As a Shield Platform Encryption feature, FLE supports custom fields in Lightning Experience, in Salesforce Classic, and in installed managed packages. Salesforce plans to retire Field-Level Encryption from the Setup UI in Winter ’27. For an improved experience, manage Field-Level Encryption from the Shield app instead.")