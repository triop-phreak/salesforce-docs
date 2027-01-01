---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df71d4c2d1e6b41cd1a9843f4f3a4378c2642dd2f9c4db54ee9e3b1296629178
title: Signup Request Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/signup_request_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.signup_request_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3da6f342fd39aa13be7e1c72596e15f13d71c17025c68b627d9991f152ac7248
description: From the Signup Request detail page you can delete and clone signup requests.
products:
  - Salesforce Platform
release: "264"
---
# Signup Request Details

From the Signup Request detail page you can delete and clone signup requests.

This table lists the attributes details (in alphabetical order).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d901e42">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d901e45">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e42 ">
              <samp class="parmname">Company</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e45 ">The name of the company requesting the trial signup.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e42 ">
              <samp class="parmname">Country</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e45 ">
              <p style="margin-bottom:0;">The two-character, upper-case ISO-3166 country code. You can find a full list of
                these codes at a number of sites, such as: <a href="http://www.iso.ch/iso/en/prods-services/iso3166ma/02iso-3166-code-lists/list-en1.html" target="_blank">www.iso.ch/iso/en/prods-services/iso3166ma/02iso-3166-code-lists/list-en1.html</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e42 ">
              <samp class="parmname">Created Org</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e45 ">The 15–character Organization ID of the trial organization created. This
              is a read-only field provided by the system once the signup request has been
              processed.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e42 ">
              <samp class="parmname">Email</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e45 ">The email address of the admin user for the trial signup.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e42 ">
              <samp class="parmname">Error Code</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e45 ">The error code if the signup request isn’t successful. This is a
              read-only field provided by the system to be used for support purposes.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e42 ">
              <samp class="parmname">First Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e45 ">The first name of the admin user for the trial signup.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e42 ">
              <samp class="parmname">Last Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e45 ">The last name of the admin user for the trial signup.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e42 ">
              <samp class="parmname">Edition</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e45 ">The Salesforce template that is used to create the trial organization. Possible
              values are <samp class="parmname">Partner Group</samp>, <samp class="parmname">Professional</samp>,
              <samp class="parmname">Partner Professional</samp>, <samp class="parmname">Sales Enterprise</samp>,
              <samp class="parmname">Professional TSO</samp>, <samp class="parmname">Enterprise</samp>,
              <samp class="parmname">Partner Enterprise</samp>, <samp class="parmname">Service
                Professional</samp>, <samp class="parmname">Enterprise TSO</samp>,
              <samp class="parmname">Developer</samp>, and <samp class="parmname">Partner
                Developer</samp>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e42 ">
              <samp class="parmname">Preferred Language</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e45 ">The language of the trial organization being created. Specify the language
              using a language code listed under Fully Supported Languages in <a href="https://help.salesforce.com/articleView?id=faq_getstart_what_languages_does.htm&amp;type=5&amp;language=en_US" target="_blank">Supported Languages</a>in
              Salesforce Help. For example, use <kbd>zh_CN</kbd> for simplified
              Chinese. The value you select overrides the language set by the locale. If you
              specify an invalid language, the organization defaults to the default language of
              the country.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e42 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e45 ">Populated during the sign-up request and for internal use by
              Salesforce.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e42 ">
              <samp class="parmname">ShouldConnectToEnvHub</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e45 ">When set to <samp class="parmname">true</samp>, the trial organization is connected to
              the Environment Hub. The sign-up must take place in the hub master organization or a
              spoke organization.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e42 ">
              <samp class="parmname">Source Org</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e45 ">The 15–character Organization ID of the Trialforce Source Organization
              from which the Trialforce template was created.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e42 ">
              <samp class="parmname">Status</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e45 ">The status of the request. Possible values are <samp class="parmname">New</samp>,
              <samp class="parmname">In Progress</samp>, <samp class="parmname">Error</samp>, or
              <samp class="parmname">Success</samp>. The default value is
              <samp class="parmname">New</samp>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e42 ">
              <samp class="parmname">Template</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e45 ">The 15–character ID of the approved Trialforce template that is the
              basis for the trial signup. The template is required and must be approved by
              Salesforce.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e42 ">
              <samp class="parmname">Template Description</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e45 ">The description of the approved Trialforce template that is the basis for the
              trial signup.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e42 ">
              <samp class="parmname">Trial Days</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e45 ">The duration of the trial signup in days. Must be equal to or less than the
              trial days for the approved Trialforce template. If not provided, it defaults to the
              trial duration specified for the Trialforce template.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e42 ">
              <samp class="parmname">Username</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d901e45 ">The username of the admin user for the trial signup. It must follow the address
              convention specified in RFC822: <a href="http://www.w3.org/Protocols/rfc822/#z10" target="_blank">www.w3.org/Protocols/rfc822/#z10</a></td>

          </tr>
        </tbody>
      </table>