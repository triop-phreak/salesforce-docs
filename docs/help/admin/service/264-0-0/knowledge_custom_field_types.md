---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5902646687b4a850a4d8f436953df7c3db485f3a0352b097a3f0d1fcd29abb66
title: Custom Fields for Articles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_custom_field_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_custom_field_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c04ca40aa48107dc5f694cf888d4f0ee215017d2bc94b3e6e1dea15b1bda754
description: The first step in creating a custom field for articles is choosing the field type.
products:
  - Service Cloud
release: "264"
---
# Custom Fields for Articles

The first step in creating a custom field for articles is choosing the field type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d163426e56">Field Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d163426e59">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">Article Currency</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">In a multiple currency org, an article can have an article currency field to
              set the article's currency ISO code.</td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">Currency</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">
              <p>Lets support reps enter a currency amount. The system formats the field as a
                currency amount, which can be useful if you export data to a spreadsheet
                application. You can make this field required to ensure that a support rep enters a
                value before saving an article.</p>
              <p>Salesforce uses the round-half-to-even
                tie-breaking rule for currency fields. For example, 23.5 becomes 24, 22.5 becomes
                22, −22.5 becomes −22, and −23.5 becomes −24.</p>
              <p style="margin-bottom:0;">Values lose precision after 15
                decimal places.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">Lets support reps enter a date or pick a date from a popup calendar. In
              reports, you can limit the data by specific dates using any custom date field. You
              can make this field required to ensure that a support rep enters a value before
              saving an article.</td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">Date/Time</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">Lets support reps enter a date or pick a date from a popup calendar, and enter
              a time of day. They can also add the current date and time by clicking the date and
              time link next to the field. The time of day includes AM or PM notation. In reports,
              you can limit the data by specific dates and times using any custom date field. You
              can make this field required to ensure that a support rep enters a value before
              saving an article.</td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">Email</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">Lets support reps enter an email address, which is validated to ensure a proper
              format. Character limit is 80. If this field is specified for contacts or leads,
              support reps can choose the address when clicking <strong class="uicontrol">Send an
                Email</strong>. You can't use custom email addresses for mass emails. You can
              make this field required to ensure that a support rep enters a value before saving
              an article.</td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">File</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">
              <p>Lets support reps upload and attach a file to an article. You can make this
                field required to ensure that a support rep enters a value before saving an article.
                Note the following caveats about File fields:</p><a name="knowledge_custom_field_types__file_field_notes"><!-- --></a>
              <ul id="knowledge_custom_field_types__file_field_notes">
                <li>The maximum attachment size is 25 MB.</li>

                <li>You can add up to 5 File fields to each article type; contact Salesforce to
                  increase these limits. </li>

                <li>If the <samp class="parmname">Disallow HTML documents and attachments</samp> security
                  setting is enabled, File fields do not support HTML files.</li>

                <li>Text content in a File field attachment is searchable. <span id="knowledge_custom_field_types__kb_file_attach_search"><a name="knowledge_custom_field_types__kb_file_attach_search"><!-- --></a>You can search up to 25 MB of attached files on an
                    article. For example, if an article has six 5-MB file attachments, the first
                    4.16 MB of each file is searchable.</span></li>

                <li>You cannot attach Salesforce CRM Content files using the File field.</li>

                <li>The File field type is not supported in Developer edition.</li>

                <li>The filename cannot exceed 40 characters.</li>

                <li>You cannot convert a File field type into any other data type.</li>

              </ul>
              <p style="margin-bottom:0;">File Fields are available in Salesforce Classic only.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">Formula</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">
              <p>Lets support reps automatically calculate values based on other values or
                fields such as merge fields.</p>
              <p>Salesforce uses the round half up tie-breaking rule
                for numbers in formula fields. For example, 12.345 becomes 12.35 and −12.345
                becomes −12.35.</p>
              <p style="margin-bottom:0;">In Database.com, the Formula editor does not provide a
                <strong class="uicontrol">Check Syntax</strong> button. Syntax checking occurs when the
                support rep attempts to save the formula.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">Lookup Relationship</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">
              <p>Creates a relationship between two records so you can associate them with each
                other. For example, opportunities have a lookup relationship with cases that lets
                you associate a particular case with an opportunity. A lookup relationship creates a
                field that lets support reps click a lookup icon and select another record from a
                window. On the associated record, you can then display a related list to show all
                the records that are linked to it. You can create lookup relationship fields that
                link to users, standard objects, or custom objects. If a lookup field references a
                record that has been deleted, Salesforce clears the value of the lookup field by
                default. Alternatively, you can choose to prevent records from being deleted if
                they're in a lookup relationship. You can make this field required to ensure that a
                support rep enters a value before saving an article.</p>
              <p>Lookup relationship fields
                are not available in Personal Edition.</p>
              <p style="margin-bottom:0;">Lookup relationship fields to
                campaign members are not available; however, lookup relationship fields from
                campaign members to other objects are available.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">Number</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">
              <p>Lets support reps enter any number. This entry is treated as a real number and
                any leading zeros are removed. You can make this field required to ensure that a
                support rep enters a value before saving an article.</p>
              <p style="margin-bottom:0;">Salesforce uses the round
                half up tie-breaking rule for number fields. For example, 12.345 becomes 12.35 and
                −12.345 becomes −12.34. Salesforce rounds numbers referenced in merge fields
                according to the user's locale, not the number of decimal spaces specified in the
                number field configuration.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">Percent</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">
              <p>Lets support reps enter a percentage number, for example, '10'. The system
                automatically adds the percent sign to the number. You can make this field required
                to ensure that a support rep enters a value before saving an article.</p>
              <p>If the
                decimal value is greater than 15, and you add a percent sign to the number, a
                runtime error occurs.</p>
              <p style="margin-bottom:0;">Values lose precision after 15 decimal
                places.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">Phone</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">
              <p>Lets support reps enter any phone number. Character limit is 40. You can make
                this field required to ensure that a support rep enters a value before saving an
                article. </p>
              <p style="margin-bottom:0;">Salesforce automatically formats it as a phone number.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">Picklist</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">Lets support reps select a value from a list you define.</td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">Picklist (Dependent)</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">Lets support reps select a value from a list dependent on the value of another
              field.</td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">Picklist (Multi-select)</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">Lets support reps select more than one picklist value from a list you define.
              These fields display each value separated by a semicolon.</td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">Text</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">Lets support reps enter any combination of letters, numbers, or symbols. You
              can set a maximum length, up to 255 characters. You can make this field required to
              ensure that a support rep enters a value before saving an article.</td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">Text Area</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">Lets support reps enter up to 255 characters that display on separate lines
              similar to a <samp class="parmname">Description</samp> field. You can make this field
              required to ensure that a support rep enters a value before saving an
              article.</td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">Text Area (Long)</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">
              <p>Lets support reps enter up to 131,072 characters that display on separate lines
                similar to a <samp class="parmname">Description</samp> field. You can set the length of this
                field type to a lower limit, if desired. Any length from 256 to 131,072 characters
                is allowed. The default is 32,768 characters. Every time a support rep presses Enter
                in a long text area field, a line break and return character are added, and both
                count toward the character limit. Also, smart links add more characters than what is
                displayed.</p>
              <p style="margin-bottom:0;">If you lower the character limit and you have articles that surpass
                the new limit, the articles can’t be edited until the limit is reset higher than
                their character counts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">Text Area (Rich)</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">
              <p>Lets support reps enter up to 131,072 characters of HTML-supported text,
                including code samples (<span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/rich_text_editor_code.png" alt="Code button for rich text editor"></span>) and smart links between Salesforce Knowledge articles. </p>
              <ul>
                <li>You can have up to 100 links to different Salesforce Knowledge articles in one
                  rich text field.</li>

                <li>When you convert a text area (rich) field to a text area (long) field, links
                  are displayed as link reference numbers, not URLs.</li>

                <li>The upgraded editor doesn’t support Internet Explorer version 7 or version 8
                  in compatibility mode. If you are using these browsers, use the older
                  editor.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e56 ">
              <samp class="parmname">URL</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163426e59 ">Lets support reps enter up to 255 characters of any valid website address. When
              support reps click the field, the URL opens in a separate browser window. Only the
              first 50 characters are displayed on the record detail pages. You can make this
              field required to ensure that a support rep enters a value before saving an
              article.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Smart Links to Salesforce Knowledge Articles](https://help.salesforce.com/s/articleView?id=service.knowledge_custom_field_rta_smartlink.htm&release=264.0.0&type=5 "Link between articles or embed links to articles in external websites and resources. With smart links, your users always get to the right version because the links are automatically updated based on the article channel, version, and URL name.")
- [Add Custom Fields to Article Types](https://help.salesforce.com/s/articleView?id=service.knowledge_fields_custom_add.htm&release=264.0.0&type=5 "Create custom fields to store information that’s important to your articles. The only standard fields provided on article types are: Article Number, Summary, Title, and URL Name. At minimum, you want to create a field where authors can write the body of the article.")
- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")