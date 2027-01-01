---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3a89ff7b99ca69e63a978fbedda998ed0dc3ed438859669cb66af997f7ab097
title: State, Country, and Territory Picklist Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/state_country_and_territory_picklist_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.state_country_and_territory_picklist_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fab76e6ab44c86463e23c5f30387810c47ee913f5c808ca877c2c2e3c6a0b01d
description: Understand the state, country, and territory picklist fields.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# State, Country, and Territory Picklist Fields

Understand the state, country, and territory picklist fields.

## Section Title

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <td class="slds-cell-wrap">
              <samp class="parmname">Field</samp>
            </td>
            <td class="slds-cell-wrap">Description</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap">
              <samp class="parmname">Country/Territory Name</samp>
            </td>
            <td class="slds-cell-wrap">The ISO-standard name that appears in the Salesforce user interface.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap">
              <samp class="parmname">Country/Territory Code</samp>
            </td>
            <td class="slds-cell-wrap">The two-letter ISO-standard code. If you change an ISO code, the new value must be
              unique. Codes are case insensitive and must contain only ASCII characters and numbers. You
              can’t edit the ISO codes of standard states or countries. You can edit the country or
              territory codes of custom states, countries, and territories only before you enable those
              states, countries, and territories for your users.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap">
              <samp class="parmname">Country/Territory Phone Code</samp>
            </td>
            <td class="slds-cell-wrap">The one- to three-digit international phone number format for this country or
              territory without the plus sign or other prefix. </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap">
              <samp class="parmname">Integration Value</samp>
            </td>
            <td class="slds-cell-wrap">
              <p>A customizable text value that is linked to a state, country, or territory code.
                Integration values for standard states, countries, and territories default to the full
                ISO-standard names. Integration values function like the API names of custom fields and
                objects and enable existing integrations to continue to work even after you set up the
                picklist.</p>
              <p>You can edit integration values to match values that you use elsewhere in your
                organization. For example, a workflow rule uses <code>USA</code>
                instead of the default <code>United States</code> as the country
                name. If you manually set the integration value for country/territory code <code>US</code> to <kbd>USA</kbd>, the workflow rule doesn’t
                break when you enable state and country/territory picklists.</p>
              <p>When you update a code value on a record, that record’s <samp class="parmname">State/​Province (text
                  only)</samp> or <samp class="parmname">Country (text only)</samp> column is populated with the
                corresponding integration value. And, when you update a state, or country <samp class="parmname">(text
                  only)</samp> column with a valid integration value, the corresponding state, or
                country/territory code column stays in sync. You can change your organization’s integration
                values after you enable state and country/territory picklists. But when you update your
                picklists’ state and country/territory integration values, the integration values on your
                records aren’t updated. Name values aren’t stored on records. Instead, they’re retrieved
                based on a record’s <samp class="parmname">State Code</samp> or <samp class="parmname">Country Code</samp>
                value. If the states, countries, or territories in your picklists have different field
                values for <samp class="parmname">Name</samp> and <samp class="parmname">Integration Value</samp>, make sure
                your report or list view filters use the correct values. Use names in <code>State</code> and <code>Country</code>
                filters, and use integration values in <code>State (text
         only)</code> and <code>Country (text only)</code> filters.
                Otherwise, your reports can fail to capture all relevant records.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap">
              <samp class="parmname">Active</samp>
            </td>
            <td class="slds-cell-wrap">Makes the state, country, or territory available in the Metadata API so that records
              can be imported that contain the country. But records aren’t available to users in Salesforce
              unless set to visible.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap">
              <samp class="parmname">Visible</samp>
            </td>
            <td class="slds-cell-wrap">Makes the state, country, or territory record available to users in Salesforce. To
              make a record visible, first make it active.</td>
          </tr>
        </tbody></table>