---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2812ea883f7a88d2747e39477a0ab070d7873c4ab5132a46d4d034e1cc0e7ecf
title: Lead Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/leads_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.leads_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f8a558853ade2a19d6f0f3ce8beb7721833fc3f974454da9703b2feb3533ea1
description: Understand what each field in a lead represents. Depending on your page layout and field-level security settings, some fields aren’t visible or editable.
products:
  - Sales Cloud
release: "264"
---
# Lead Fields

Understand what each field in a lead represents. Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Pro Suite</strong>, and <strong>Developer</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30.72463768115942%">
          <col style="width:69.27536231884058%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13001e88">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13001e91">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <span id="leads_fields__AddressField"><a name="leads_fields__AddressField"><!-- --></a>
                <samp class="parmname">Address</samp>
              </span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">
              <span id="leads_fields__AddressFieldDef"><a name="leads_fields__AddressFieldDef"><!-- --></a>Street address for the lead, for example, 475 Boardwalk
                Ave. Up to 255 characters are allowed in this field.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <span id="leads_fields__AnnRevField"><a name="leads_fields__AnnRevField"><!-- --></a>
                <samp class="parmname">Annual Revenue</samp>
              </span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">
              <span id="leads_fields__AnnRevDef"><a name="leads_fields__AnnRevDef"><!-- --></a>Amount of annual revenue at lead’s company.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Campaign</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Name of the campaign responsible for generating the lead. Displays only when
              creating a lead. Data entered in this field is stored in the Campaign History
              related list on the lead.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname" id="leads_fields__field_city"><a name="leads_fields__field_city"><!-- --></a>City</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">
              <span id="leads_fields__CityFieldDef"><a name="leads_fields__CityFieldDef"><!-- --></a>City portion of the lead’s address, for example, San
                Francisco. Up to 40 characters are allowed in this field.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <span id="leads_fields__CompanyField"><a name="leads_fields__CompanyField"><!-- --></a>
                <samp class="parmname">Company</samp>
              </span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">
              <span id="leads_fields__CompanyFieldDef"><a name="leads_fields__CompanyFieldDef"><!-- --></a>Name of company with which lead is affiliated. Up to 255
                characters are allowed in this field.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Company Name (Local)</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Name of the company in the local language.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname" id="leads_fields__CountryLabel"><a name="leads_fields__CountryLabel"><!-- --></a>Country</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Country portion of user’s address. Entry is selected from a picklist of
              standard values, or entered as text. Up to 80 characters are allowed if the field is
              a text field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname" id="leads_fields__field_created_by"><a name="leads_fields__field_created_by"><!-- --></a>Created By</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">User who created the lead, including creation date and time. (Read
              only)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname" id="leads_fields__field_description"><a name="leads_fields__field_description"><!-- --></a>Description</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Description of the lead. Up to 32 KB of data is allowed in this field. Only the
              first 255 characters appear in reports.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Do Not Call</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">
              <span id="leads_fields__DoNotCallFieldDef"><a name="leads_fields__DoNotCallFieldDef"><!-- --></a>Whether the contact wants to be contacted by phone.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname" id="leads_fields__field_email"><a name="leads_fields__field_email"><!-- --></a>Email</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">
              <p>Email address of lead. Must be a valid email address in the form:
                jsmith@acme.com. Up to 80 characters are allowed in this field. </p>
              <p style="margin-bottom:0;">Click the email
                address in this field to send an email using your personal email application. If
                the <span id="leads_fields__GmailButtonsLinksTitle"><a name="leads_fields__GmailButtonsLinksTitle"><!-- --></a>Gmail Buttons and Links</span> feature is
                enabled, you can click the Gmail link next to the field to send an email from your
                Gmail account. See <a href="https://help.salesforce.com/s/articleView?id=experience.google_gmail_activate.htm&amp;type=5&amp;language=en_US" target="_blank">Gmail™ in Salesforce</a> for more
                information.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname" id="leads_fields__field_email_opt_out"><a name="leads_fields__field_email_opt_out"><!-- --></a>Email Opt Out</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">
              <span id="leads_fields__EmailOptOutFieldDef"><a name="leads_fields__EmailOptOutFieldDef"><!-- --></a>Whether the lead wants to receive email
                (<code>false</code>) or not (<code>true</code>).</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">Engagement History</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">A chart showing the lead's inbound and outbound engagements for the last 30
              days. Available with Sales Engagement.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname" id="leads_fields__field_fax"><a name="leads_fields__field_fax"><!-- --></a>Fax</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Lead’s fax number. Up to 40 characters are allowed in this field. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname" id="leads_fields__field_fax_opt_out"><a name="leads_fields__field_fax_opt_out"><!-- --></a>Fax Opt Out</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Lead hasn’t requested to be included in broadcast faxes.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname" id="leads_fields__field_first_name"><a name="leads_fields__field_first_name"><!-- --></a>First Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">First name of the lead, as displayed on the lead edit page. Up to 40 characters
              are allowed in this field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">First Name (Local)</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">First name of the lead translated into the local language.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Gender Identity</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">The lead's personal and self-identified experience of their gender, which do or
              don’t correspond to the lead’s designated sex at birth.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Industry</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Primary business of lead’s company. Entry is selected from a picklist of
              available values, which are set by an administrator. Each picklist value can have up
              to 40 characters. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname" id="leads_fields__field_last_name"><a name="leads_fields__field_last_name"><!-- --></a>Last Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Last name of the lead, as displayed on the lead edit page. Up to 80 characters
              are allowed in this field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Last Name (Local)</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Last name of the lead translated into the local language.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Last Transfer Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">The date and time the lead owner was last changed.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Lead Currency</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">The default currency for all currency amount fields in the lead. Amounts
              display in the lead currency and are also converted to the user’s personal currency.
              Available only for organizations that use multiple currencies.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Lead Division</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">
              <p style="margin-bottom:0;">Division to which the lead belongs. Available only in organizations that use
                divisions to segment their data.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Lead Owner</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Assigned owner of the lead.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Lead Record Type</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Name of the field that determines what picklist values are available for the
              record. The record type can be associated with a lead process. Available in
              Professional, Enterprise, Unlimited, Performance, and Developer Editions.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname" id="leads_fields__field_lead_source"><a name="leads_fields__field_lead_source"><!-- --></a>Lead Source</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">
              <span id="leads_fields__field_lead_source_desc"><a name="leads_fields__field_lead_source_desc"><!-- --></a>Source of lead, for example, Advertisement, Partner,
                or Web. Entry is selected from a picklist of available values, which are set by an
                administrator. Each picklist value can have up to 255 characters.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Lead Status</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Status of the lead, for example, Open, Contacted, Qualified. Entry is selected
              from a picklist of available values, which are set by an administrator. Each
              picklist value can have up to 40 characters.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Middle Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">
              <p>Middle name of the lead, as displayed on the lead edit page. Up to 40
                characters are allowed for this field. </p>
              <p style="margin-bottom:0;">To enable this field, contact Salesforce
                Customer Support. Next, from Setup, enter <kbd>User Interface</kbd> in
                the <samp class="parmname">Quick Find</samp> box, then select <strong class="uicontrol">User
                  Interface</strong>. Then select <samp class="parmname">Enable Name Suffixes for Person
                  Names</samp>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Middle Name (Local)</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">
              <p>Middle name of the lead translated into the local language. </p>
              <p style="margin-bottom:0;">To enable this
                field, contact Salesforce Customer Support. Next, from Setup, enter
                <kbd>User Interface</kbd> in the <samp class="parmname">Quick Find</samp>
                box, then select <strong class="uicontrol">User Interface</strong>. Then select
                <samp class="parmname">Enable Name Suffixes for Person Names</samp>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname" id="leads_fields__field_mobile"><a name="leads_fields__field_mobile"><!-- --></a>Mobile</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Cellular or mobile phone number. Up to 40 characters are allowed in this field.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Modified By</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">User who last changed the lead fields, including modification date and time.
              Modified By doesn’t track changes made to any of the related list items on the lead.
              (Read only)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Combined first name, middle name (beta), last name, and suffix (beta) of lead,
              as displayed on lead detail page. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <span id="leads_fields__NoEmployeesField"><a name="leads_fields__NoEmployeesField"><!-- --></a>
                <samp class="parmname">No. of Employees</samp>
              </span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">
              <span id="leads_fields__NoEmployeesFieldDef"><a name="leads_fields__NoEmployeesFieldDef"><!-- --></a>Number of employees at the lead’s company.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Partner Account</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Read-only field that indicates the lead is owned by a partner user.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname" id="leads_fields__field_phone"><a name="leads_fields__field_phone"><!-- --></a>Phone</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">
              <span id="leads_fields__PhoneFieldDef"><a name="leads_fields__PhoneFieldDef"><!-- --></a>Lead’s primary phone number. Up to 40 characters are allowed
                in this field.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Pronouns</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">The lead’s personal pronouns, reflecting their gender identity. The entry is
              selected from a picklist of available values, which the administrator sets. Maximum
              40 characters.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Rating</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Indicates value or prospect of the lead, for example, Hot, Warm, Cold. Entry is
              selected from a picklist of available values, which are set by an administrator.
              Each picklist value can have up to 40 characters.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Read</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Flag indicating that the lead has been viewed or edited by the lead owner. The
              flag isn’t shown on lead edit or detail pages. Leads marked as “Read” don’t contain
              a check mark in the Unread column on leads list views.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname" id="leads_fields__salutation"><a name="leads_fields__salutation"><!-- --></a>Salutation</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Title for addressing the lead, for example, Mr., Ms., Dr., or Prof. Entry is
              selected from a picklist of available values, which are set by an administrator.
              Each picklist value can have up to 40 characters.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">State/Province</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">State or province portion of user’s address. Entry is selected from a picklist
              of standard values, or entered as text. Up to 80 characters are allowed if the field
              is a text field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Suffix</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">
              <p>Name suffix of the lead, as displayed on the lead edit page. Up to 40
                characters are allowed for this field. </p>
              <p style="margin-bottom:0;">To enable this field, contact Salesforce
                Customer Support. Next, from Setup, enter <kbd>User Interface</kbd> in
                the <samp class="parmname">Quick Find</samp> box, then select <strong class="uicontrol">User
                  Interface</strong>. Then select <samp class="parmname">Enable Name Suffixes for Person
                  Names</samp>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname" id="leads_fields__fields_title"><a name="leads_fields__fields_title"><!-- --></a>Title</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Position of lead within his or her company. Up to 128 characters are allowed in
              this field. When converting a lead to a person account, the conversion fails if the
              lead Title field contains more than 80 characters.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Total Cadences</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">The number of Sales Engagement cadences the lead is assigned to. This field is
              only available in list views.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Unread</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Flag indicating that the lead hasn’t been viewed or edited by the lead owner.
              The flag isn’t shown on lead edit or detail pages. Leads marked as “Unread” contain
              a check mark in the Unread column on leads list views. The Unread field is set to
              false when the lead is converted.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <samp class="parmname">Custom Links</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">Listing of custom links for leads as set up by your administrator.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <span id="leads_fields__WebsiteField"><a name="leads_fields__WebsiteField"><!-- --></a>
                <samp class="parmname">Website</samp>
              </span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">
              <span id="leads_fields__WebsiteFieldDef"><a name="leads_fields__WebsiteFieldDef"><!-- --></a>URL of company’s website, for example, www.acme.com. Up to
                255 characters are allowed in this field; only the first 50 are displayed.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e88 ">
              <span id="leads_fields__ZIPfield"><a name="leads_fields__ZIPfield"><!-- --></a>
                <samp class="parmname">ZIP</samp>
              </span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13001e91 ">
              <span id="leads_fields__ZIPFieldDef"><a name="leads_fields__ZIPFieldDef"><!-- --></a>ZIP code or postal code portion of the lead’s address. Up to 20
                characters are allowed in this field.</span>
            </td>

          </tr>
        </tbody>
      </table>