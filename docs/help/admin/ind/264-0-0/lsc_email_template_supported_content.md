---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 239b70eced6b9df984e30d6ec46fe5febcd7677990d019398e6fee6ebd796e41
title: Supported Content in Email Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_template_supported_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_supported_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 032a4b4469ec626737b15328facdd66165c4a4524531a0cfc968993340bceefb
description: Add additional content into email template HTML and ZIP files.
products:
  - Life Sciences
release: "264"
---
# Supported Content in Email Templates

Add additional content into email template HTML and ZIP files.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## DateTime Picker

Add a date, time, or date and time picker to an email template.

Add a date picker without a predefined date so that the current date is prepopulated. Use a `span` element with the `LSC_DateTimeInput` class, for example:

```
<span class="LSC_DateTimeInput">
</span>
```

Add a time picker without a predefined time so that the current time is prepopulated. Use a `span` element with the `LSC_DateTimeInput` class and a `time` attribute, for example:

```
<span class="LSC_DateTimeInput" time>
</span>
```

Add a time picker without a predefined time and with a time zone stamp so that the current time is prepopulated with the time zone. Use a `span` element with `LSC_DateTimeInput` class and a `time timezone` attribute, for example:

```
<span class="LSC_DateTimeInput" time timezone>
</span>
```

Add a date or time picker with a predefined value. Use a `span` element with `LSC_DateTimeInput` class, and include the predefined date or time value inside the class, for example:

```
<span class="LSC_DateTimeInput">
30/07/2025
</span>
```

## Deep Link Tokens

Add the ability to use a token and a link within an email template so that healthcare professionals (HCPs) can easily open and log into their company site. A Salesforce admin must first add a custom field to the account object to store the required tokens. For example, a Salesforce admin adds these custom fields to the account object.

- `orchestrationlogintokenlong__c`
- `orchestrationlogintokenshort__c`

In the email template, you can use these Mustache variables to insert the token into the link.

- `{{recipient.orchestrationlogintokenlong__c}}`
- `{{recipient.orchestrationlogintokenshort__c}}`

For example, this link uses a token.

```
https://examplesite.com/portal?token={{recipient.orchestrationlogintokenlong__c}
```

## Dropdown Fields and Values

Add dropdown fields with predefined text or URL values to an email template. Users can select these sections or tags in the template and preview the content before they send the email.

To add a dropdown and values, use a `span` element with the `LSC_DropDownInput` class. These attributes are supported.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132808e184">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132808e187">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d132808e184 "><samp class="parmname">option</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132808e187 ">The predefined values for the dropdown. You can configure several options, but users
              can select only one.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d132808e184 "><samp class="parmname">default</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132808e187 ">The default value for the dropdown.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d132808e184 "><samp class="parmname">link</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132808e187 ">A dropdown value that’s a URL link. Include the URL address and link text.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d132808e184 "><samp class="parmname">subject</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132808e187 ">
              <p>Dropdown values with this parameter can override the email template subject so that
                users can select from predefined email subjects. </p>
              <p>Predefined subjects appear regardless of
                the subject settings on the Email Settings page and in each email template's details. See
                <a href="https://help.salesforce.com/s/articleView?id=ind.lsc_email_settings_subject_options.htm&amp;release=264.0.0&amp;type=5" title="Your email template ZIP files determine which predefined subjects your field users can select. Two settings control whether they can enter their own subject.">Email Subject Options
                  for Sales Reps</a>.
              </p>
              <p style="margin-bottom:0;">The subject parameter supports recipient attributes, for
                example, “Hello, dear <var> {{recipient.fieldname}}</var>.”</p>
            </td>

          </tr>
        </tbody>
      </table>

See this example.

```

<span class="LSC_DropDownInput">
<span>option1</span>
<span link="https://www.google.com">option2</span>
<span default>option3</span>
</span>
<span class="LSC_DropDownInput" subject>
<span>option1 subject</span>
<span default link="https://www.google.com">option2 subject</span>
<span>option3 subject</span>
</span>
```

## Fragments

Email fragments are pieces of HTML code that users can select and combine in the body of an email to customize the content. In the email template ZIP file, add the email fragments in the fragments folder. Fragment file names are mapped to fragment record names in Salesforce.

To enable users to select fragments in the email body, add the `LSC_EmailFragments` class to the template’s index.html file. These attributes are supported.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132808e289">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132808e292">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d132808e289 "><samp class="parmname">min</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132808e292 ">
              <p>The minimum number of fragments that users can select for the template. </p>
              <ul>
                <li>To make fragment selection optional, set <code>min="0"</code>.</li>

                <li>To make fragment selection mandatory, enter any number that's greater than 0.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d132808e289 "><samp class="parmname">max</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132808e292 ">The maximum number of fragments that users can select for the template.</td>

          </tr>
        </tbody>
      </table>

See this example.

```
<table class = "LSC_EmailFragments" min="1" max="3">
</table>
```

When you include fragments in your email template, keep these considerations in mind.

- Enclose fragments in a `<table>` tag.
- To render fragments correctly, enclose fragments in `<tr><td>` tags.
- To include images or links, use the `<a href>` tag.
- You can include other attributes supported for Life Sciences Customer Engagement.
- You can’t include HTML start and end tags, such as `<HTML>` or `<BODY>`.

See this fragment example.

```
<tr>
	<td>
	<table>
	<tr>
	<td>
	<a href="https://www.google.com/">Link</a>
	</td>
	</tr>
	</table>
	</td>
</tr>
```

## Presentation Links

Add a placeholder for presentation links where you want links to appear in the email content. In the Send Email window, users can see the presentation names and links, reorder them, and delete them. When users share presentations, links are generated automatically and inserted in the email. See [Send Presentations as Email Links](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_send_as_link.htm&release=264.0.0&type=5 "Help your users improve engagement with healthcare professionals (HCPs) by sending presentations as secure links. Field users can select multiple presentations and embed links automatically into approved email templates, and HCPs can review presentations in a dedicated portal without downloading email attachments. Links reflect the latest version of the presentation and expire after a defined amount of time, so HCPs know they’re seeing the most up-to-date content. Rich engagement data—including pages viewed, time spent per page, and the HCP’s navigation path—helps you to optimize presentations for future interactions.").

To add a rich text section in an email template, add an element with the `LSC_PresentationLinks` class, for example:

```
<div class="LSC_PresentationLinks">
</div>
```

## Rich Text Section

Add a rich text section to the email template. When users preview email content, they can select these sections to enter and format text before they send the email.

To add a rich text section in an email template, add an element with the `LSC_RichTextInput` class, for example:

```
<div class="LSC_RichTextInput">
</div>
```

When you include a rich text section in your email template, keep these considerations in mind.

- To make the rich text field mandatory, add the `required=”true”` attribute.
- To use the `LSC_RichTextInput` class with predefined text, include only the text, text tags, such as `<p>` and `<span>`, and text formatting tags, such as `<i>` and `<b>`.
- The template styling controls the text size in the rich text section.

When users send emails, the text editor supports these options.

- Bold text
- Italic text
- Underlined text
- Strikethrough text
- Align left
- Align center
- Align right
- Numbered list
- Bulleted list
- Indent formatting
- Outdent formatting

## User Pictures

To add a user picture in the email template, include this code in the template’s HTML where you want the picture to appear. These attributes are supported.

 
| Attribute | Description |
| --- | --- |
| height | The picture’s height, in pixels. |
| width | The picture’s width, in pixels. |
| alt | The text that users see when they hover over the image. |

See this example.

```
{{#sender.useradditionalinfo.userpictureurl}}
<img src="{{{sender.useradditionalinfo.userpictureurl}}}" alt="" height="" width="" />
{{/sender.useradditionalinfo.userpictureurl}}
```