---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e9624dce9c1610d90ff2610489fb6c73cd6d094c3ef85230a2f3330fff7b62f
title: Manage Information About Your Company
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/company_information_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.company_information_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eccf5037930c83cb90068214d3a64c7da6b0b9617961f972e9e0271ac4415f44
description: The Company Information page shows all the important information about your company (listed here in alphabetical order). The page also includes the user and feature licenses purchased for your organization.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Manage Information About Your Company

The Company Information page shows all the important information about your company (listed here in alphabetical order). The page also includes the user and feature licenses purchased for your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The available fields vary according to which Salesforce Edition you have.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150361e57">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150361e60">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Address</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Street address of the organization. Up to 255 characters are allowed in this
            field.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Admin Newsletter</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Allow administrators in your organization to choose whether they want to receive
            administrator-targeted promotional emails from Salesforce.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">API Requests, Last 24 Hours</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">The total number of API requests issued by the organization in the last 24 hours.
            The maximum number of requests depends on your Edition. </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">City</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">City in which organization is located. Up to 40 characters are allowed in this
            field.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname" id="company_information_fields__corporateCurrencyTitle"><a name="company_information_fields__corporateCurrencyTitle"><!-- --></a>Corporate Currency</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">
            <span id="company_information_fields__corporateCurrencyDescription"><a name="company_information_fields__corporateCurrencyDescription"><!-- --></a>The currency in which the organization's
              corporate headquarters reports revenue. Serves as the basis for all currency
              conversion rates. Only for organizations that use multiple currencies.</span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Country</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Country portion of user’s address. Entry is selected from a picklist of standard
            values, or entered as text. Up to 80 characters are allowed if the field is a text
            field.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Created By</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">User who signed up the organization, including creation date and time. (Read
            only)</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname" id="company_information_fields__currencyLocaleTitle"><a name="company_information_fields__currencyLocaleTitle"><!-- --></a>Currency Locale</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">
            <span id="company_information_fields__currencyLocaleDescription"><a name="company_information_fields__currencyLocaleDescription"><!-- --></a>The country or geographic region in which the
              organization is located. The setting affects the format of currency amounts. For
              single currency organizations only.</span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname" id="company_information_fields__defaultLanguageTitle"><a name="company_information_fields__defaultLanguageTitle"><!-- --></a>Default Language</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">
            <p>
              <span id="company_information_fields__defaultLanguageDescription1"><a name="company_information_fields__defaultLanguageDescription1"><!-- --></a>The default language that is selected for new
                users in the organization. This setting determines the language used for the user
                interface text and help. In all editions except Personal Edition and Database.com,
                individual users can separately set the language for their own login, which
                overrides the organization setting. In Group Edition, this field is called
                <samp class="parmname">Display Language</samp>. </span>
            </p>
            <p id="company_information_fields__defaultLanguageDescription2"><a name="company_information_fields__defaultLanguageDescription2"><!-- --></a>This setting also determines the language in which
              all customizations—such as custom fields, tabs, and user interface options—are
              stored. For customizations, individual users' language settings don’t override this
              setting.</p>
            <p style="margin-bottom:0;">If you edit or clone existing filter criteria, check that this setting matches the
              default language that was configured when the filter criteria was originally set.
              Otherwise, the filter criteria can be evaluated differently than expected.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname" id="company_information_fields__defaultLocaleTitle"><a name="company_information_fields__defaultLocaleTitle"><!-- --></a>Default Locale</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">
            <span id="company_information_fields__defaultLocaleDescription"><a name="company_information_fields__defaultLocaleDescription"><!-- --></a>The default country or geographic region that is
              selected for new users in the organization. This setting determines the format of
              dates, times, and names in Salesforce. In Contact Manager, Group, Professional,
              Enterprise, Unlimited, Performance, and Developer Edition organizations, individual
              users can set their personal locale, which overrides the organization setting. In
              Group Edition, this field is called <samp class="parmname">Locale</samp>.</span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname" id="company_information_fields__defaultTimeZoneTitle"><a name="company_information_fields__defaultTimeZoneTitle"><!-- --></a>Default Time Zone</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">
            <p>
              <span id="company_information_fields__defaultTimeZoneDescription"><a name="company_information_fields__defaultTimeZoneDescription"><!-- --></a>Primary time zone in which the organization is
                located. A user's individual <samp class="parmname">Time Zone</samp> setting overrides the
                organization's <samp class="parmname">Default Time Zone</samp> setting. </span>
            </p>
            <p style="margin-bottom:0;" id="company_information_fields__defaultTimeZoneUSNote"><a name="company_information_fields__defaultTimeZoneUSNote"><!-- --></a>Note: Organizations in Arizona
              typically select “Mountain Standard Time,” and organizations in parts of Indiana
              that don’t follow Daylight Savings Time usually select “Eastern Standard Time.”</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Division</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Group or division that uses the service, for example, PC Sales Group. Up to 40
            characters are allowed in this field.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Fax</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Fax number. Up to 40 characters are allowed in this field.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Fiscal Year Starts In</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">If using a standard fiscal year, the starting month and year for the
            organization’s fiscal year. If using a custom fiscal year, the value is “Custom Fiscal
            Year.”</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Hide Notices About System Downtime</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Select this checkbox to prevent advance notices about planned system downtime
            from displaying to users when they log in to Salesforce.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Hide Notices About System Maintenance</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Select this checkbox to prevent advance notices about planned system maintenance
            from displaying to users when they log in to Salesforce.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 "><samp class="parmname">Locale Formats</samp></td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Indicates the locale formats used in the org. Locale formats are either ICU or
            JDK. We recommend all orgs use ICU locale formats. (Read only)</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Modified By</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">User who last changed the company information, including modification date and
            time. (Read only)</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Newsletter</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Allow users in your organization to choose whether they want to receive
            user-targeted promotional emails from Salesforce.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Organization Edition</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Edition of the organization, such as Developer Edition or Enterprise
            Edition.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Organization Name</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Name of the organization. Up to 80 characters are allowed in this field.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Phone</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Main phone number at organization. Up to 40 characters are allowed in this
            field.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Primary Contact</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Person who is main contact or administrator at the organization. You can enter a
            name, or select a name from a list of previously defined users. Up to 80 characters
            are allowed in this field.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Restricted Logins, Current Month</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">
            <p>Number of restricted login users who have logged in during the current month.
            </p>
            <p style="margin-bottom:0;">This value resets to zero at the beginning of each month. The maximum number of
              restricted login users for the organization is in parentheses.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Salesforce Licenses</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Number of Salesforce user accounts that can be defined for access to the service.
            This number represents the Salesforce user licenses for which the organization is
            billed, if charges apply.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Salesforce Organization ID</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Code that uniquely identifies your organization to Salesforce.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">State/Province</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">State or province portion of user’s address. Entry is selected from a picklist of
            standard values, or entered as text. Up to 80 characters are allowed if the field is a
            text field.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Streaming API Events, Last 24 Hours</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">The total number of Streaming API events used by the organization in the last 24
            hours. The maximum number of events depends on your edition.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Zip</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Zip or postal code of the organization. Up to 20 characters are allowed in this
            field.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Used Data Space</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Amount of data storage in use. The value is expressed as a measurement (for
            example, 500 MB) and as a percentage of the total amount of data storage available
            (for example, 10%).</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e57 ">
            <samp class="parmname">Used File Space</samp>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150361e60 ">Amount of file storage in use. The value is expressed as a measurement (for
            example, 500 MB) and as a percentage of the total amount of file storage available
            (for example, 10%).</td>

        </tr>
      </tbody>
    </table>