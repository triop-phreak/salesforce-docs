---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2465d1d625ebf56f4a20364ba46e034d3512bcc27245a09d0672fa1c918d1732
title: Supported Attributes in Email Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_template_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dd50f49ec804be23782447440bc1652e02a2c616ec988610e730259dd22fbf7
description: By using Mustache variables, you can access Life Sciences attributes dynamically from an email template.
products:
  - Life Sciences
release: "264"
---
# Supported Attributes in Email Templates

By using Mustache variables, you can access Life Sciences attributes dynamically from an email template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

The Life Sciences Cloud mobile app supports these attributes for email templates. On the desktop site, only attributes on the user and account objects, which represent the email sender and recipient, are supported.

Life Sciences email templates support all populated fields on these objects and their associated objects as variables. If you use lookup or relationship fields as variables, the ID of the related record shows in the email body. Enter all field names in lowercase.

## Supported Account (Recipient) Object Attributes

The account object represents an email recipient. Life Sciences email templates support all populated fields on the account object and these associated objects as variables.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115284e76">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115284e79">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115284e82">Format</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e76 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e79 ">All fields on the account object, which represents the email recipient.</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e82 "><code>{{recipient.<var>fieldName</var>}}</code></td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e76 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e79 ">Record types for the account object.</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e82 ">
              <p><code>{{recipient.recordtype.<var>name</var>}}</code></p>
              <p style="margin-bottom:0;"><code>{{recipient.recordtype.<var>id</var>}}</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e76 ">HealthcareProvider</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e79 ">All fields on the associated healthcare provider object.</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e82 "><code>{{recipient.healthcareproviders.0.<var>fieldName</var>}}</code></td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e76 ">HealthcareProviderSpecialty</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e79 ">
              <p>All fields on the associated healthcare provider specialty object. </p>
              <p style="margin-bottom:0;">Returns only
                active records that are set to IsPrimarySpecialty.</p>
            </td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e82 "><code>{{recipient.healthcareproviderspecialties.0.<var>fieldName</var>}}</code></td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e76 ">ContactPointAddress</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e79 ">
              <p>All fields on the associated contact point address object. </p>
              <p>Returns only records
                that are set to IsPrimary, ordered by preference rank. Addresses are used in this
                order.</p>
              <ul>
                <li>If the preferred address is set on the related provider account territory information
                  record, that address is used.</li>

                <li>If the preferred address isn’t set but a related contact point address record is set to
                  primary, that address is used.</li>

                <li>Otherwise, the primary address that was created most recently is used.</li>

                <li>If there’s no recent primary address, the address that was created most recently is
                  used.</li>

              </ul>
            </td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e82 "><code>{{recipient.contactpointaddresses.0.<var>fieldName</var>}}</code></td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e76 ">ContactPointEmail</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e79 ">
              <p>All fields on the associated contact point email object. </p>
              <p style="margin-bottom:0;">Returns only records that
                are set to IsPrimary, ordered by preference rank.</p>
            </td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e82 "><code>{{recipient.contactpointemails.0.<var>fieldName</var>}}</code></td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e76 ">ContactPointPhone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e79 ">
              <p>All fields on the associated contact point phone object. </p>
              <p style="margin-bottom:0;">Returns only records that
                are set to IsPrimary, ordered by preference rank.</p>
            </td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e82 "><code>{{recipient.contactpointphones.0.<var>fieldName</var>}}</code></td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e76 ">ContactPointSocial</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e79 ">
              <p>All fields on the associated contact point social object. </p>
              <p style="margin-bottom:0;">Returns the records that
                were updated most recently first.</p>
            </td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e82 "><code>{{recipient.contactpointsocials.0.<var>fieldName</var>}}</code></td>

          </tr>
        </tbody>
      </table>

## Supported User (Sender) Object Attributes

The user object represents the email sender. Life Sciences email templates support all populated fields on the user object and these associated objects as variables.

  
| Object | Description | Format |
| --- | --- | --- |
| User | All fields on the user object, which represents the email sender. | `{{sender.fieldName}}` |
| UserAdditionalInfo | All fields on the associated user additional info object. | `{{sender.useradditionalinfo.fieldName}}` |
| LifeScienceMobileApp | All fields on the associated Life Science mobile app record. | `{{sender.lifescimobileapp.fieldName}}` |

## Supported Visit Object Attributes

Life Sciences email templates support all populated fields on the visit object and these associated objects as variables.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115284e356">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115284e359">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115284e362">Format</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e356 ">Visit</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e359 ">
              <p>All fields on the visit object.</p>
              <p style="margin-bottom:0;">Supported in email templates for remote engagement
                invitations.</p>
            </td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e362 "><code>{{visit.<var>fieldName</var>}}</code></td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e356 ">ProviderVisit</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e359 ">All fields on the associated provider visit object.</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d115284e362 "><code>{{visit.providervisits.0.<var>fieldName</var>}}</code></td>

          </tr>
        </tbody>
      </table>

## Supported Formula Fields

Life Sciences email templates support formula fields as variables only for the user and account objects, which represent the email sender and recipient.

The Life Sciences Cloud mobile app supports all [standard formula operators and functions](https://help.salesforce.com/s/articleView?id=platform.customize_functions.htm&language=en_US), with these exceptions.

- CURRENCYRATE
- DISTANCE
- GETRECORDIDS
- GETSESSIONID
- HTMLENCODE
- HYPERLINK
- IMAGEPROXYURL
- INCLUDE
- ISCLONE
- JSENCODE
- JSINHTMLENCODE
- JUNCTIONIDLIST
- LINKTO
- REQUIRESCRIPT
- URLENCODE
- URLFOR
- VLOOKUP

## Supported Variables

Life Sciences email templates support these variables.

 
| Variable | Description |
| --- | --- |
| surveyDeveloperName | The developer name of a survey. To reference this variable, include `{{surveyDeveloperName}}` in the email template. |
| surveyInvitationLink | A link to a survey. To reference this variable, include `{{surveyInvitationLink}}` in the email template. |
| remotesession.url | The URL that’s generated for a remote session with a specific account. Email templates for remote engagement invitations support this variable. |

## Merge Variables in HTML Files

Emails get record data through merge variables in the HTML file. These are lowercase mustache tokens like {{mngevent.name}} or {{recipient.firstname}} that are replaced with real values when the email is sent.

- Any standard or custom field can be used as a merge variable. In Event Management, this includes fields on the Managed Event, Account, User, and User Additional Info objects.
- For the system to auto-populate the record data, the user must have access to the field in the variable, and the field must have a value.
- The merge variable must follow the mustache token syntax (double curly braces): {{object.fieldname}}, in lower case.
- Use the following Event Management merge variables as examples to draft your own.
    - Managed Event: {{mngevent.name}}, {{mngevent.status}}
    - Account (recipient): {{recipient.firstname}}, {{recipient.lastname}}
    - User (sender): {{sender.name}}, {{sender.email}}
    - User Additional Info (a related object): {{sender.useradditionalinfo.fieldname}}

For more information on merge variables in Event Management, see [Integration with Email](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_integration_with_email.htm&release=264.0.0&type=5 "To get started with event management email integration, complete the prerequisite tasks.").