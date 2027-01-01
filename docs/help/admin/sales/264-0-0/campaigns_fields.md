---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13e97380bc7dc3085653ce1b87780a972062a235aeba72cd05827f2e5b99a28e
title: Campaign Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 307dcdba28a272f7fdbe97a34a8c88765deb7010c44f6be824c86fadba9e4e60
description: Understand what each field in a campaign represents. Depending on your page layout and field-level security settings, some fields may not be visible or editable.
products:
  - Sales Cloud
release: "264"
---
# Campaign Fields

Understand what each field in a campaign represents. Depending on your page layout and field-level security settings, some fields may not be visible or editable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39737e73">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39737e76">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Active</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Checkbox to mark whether the campaign is active or not.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Actual Cost</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Amount of money spent to run the campaign.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Budgeted Cost</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Amount of money budgeted for the campaign.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Campaign Currency</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">The default currency for currency amount fields in the campaign. Amounts
              display in the campaign currency and are also converted to the user’s personal
              currency. Available only for organizations that use multiple currencies.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Campaign Member Type</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Record type for campaign members; determines the page layout of the members of
              the campaign.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Campaign Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Identifying name for the campaign.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Campaign Owner</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Assigned owner of the campaign.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Campaign Record Type</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Record type for the campaign; determines the picklist values available for the
              campaign.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">Campaign Stage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">This field is available with Marketing Cloud Growth and Advanced editions. The
              lifecycle stage of the campaign based on the status of all of its related flows. See
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_reporting_ref.htm&amp;type=5&amp;language=en_US" target="_blank">Tools for Tracking and Reporting on
                Campaigns</a>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Converted Leads in Campaign</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Number of leads that were converted to accounts due to the marketing efforts in
              the campaign. Salesforce automatically calculates this amount using all associated
              records regardless of whether you have read access to them. For more information on
              converting leads, see <a href="https://help.salesforce.com/s/articleView?id=sales.leads_convert.htm&amp;release=264.0.0&amp;type=5" title="Keep the sales process moving when you qualify a lead and then convert it to a contact. Relate that contact to either an existing account in Salesforce, or an account that you create. And if the lead you’re converting results in a deal that looks promising, create an opportunity record at the same time.">Convert
                Qualified Leads</a>. <span id="campaigns_fields__StatFormulas"><a name="campaigns_fields__StatFormulas"><!-- --></a>This field cannot be referenced in
                formulas for workflow rules, validation rules, field updates, or approval
                processes, but it can be referenced in custom formula fields. Updates to this
                field do not trigger workflow rules.</span></td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Created By</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">User who created the campaign including creation date and time. (Read
              only)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Custom Links</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Listing of custom links for campaigns as set up by your administrator.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Description</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Description of the campaign. Up to 32KB of data are allowed in this field. Only
              the first 255 characters display in reports.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">End Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Ending date for the campaign. Responses received after this date are still
              counted.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Expected Response (%) </samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Percentage of responses you expect to receive for the campaign.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Expected Revenue</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Amount of money you expect to generate from the campaign.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Last Modified By</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">User who last changed the campaign fields, including modification date and
              time. This does not track changes made to any of the related list items on the
              campaign. (Read only)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Opportunities in Campaign</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Calculated field for number of opportunities associated with the campaign.
              (Read only) <span id="campaigns_fields__Sharing"><a name="campaigns_fields__Sharing"><!-- --></a>Salesforce automatically calculates this amount using
                all associated records regardless of whether you have read access to them.</span>
              This field cannot be referenced in formulas for workflow rules, validation rules,
              field updates, or approval processes, but it can be referenced in custom formula
              fields. Updates to this field do not trigger workflow rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Num Sent</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Number of individuals targeted by the campaign. For example, the number of
              emails sent.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Won Opportunities in Campaign</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Calculated field for number of closed/won opportunities associated with the
              campaign. (Read only) Salesforce automatically calculates this amount using all
              associated records regardless of whether you have read access to them. This field
              cannot be referenced in formulas for workflow rules, validation rules, field
              updates, or approval processes, but it can be referenced in custom formula fields.
              Updates to this field do not trigger workflow rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Parent Campaign</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">The campaign above the selected campaign in the campaign hierarchy. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Start Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Starting date for the campaign.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Status</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Status of the campaign, for example, Planned, In Progress. Entry is selected
              from a picklist of available values, which are set by an administrator. Each
              picklist value can have up to 40 characters.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname" id="campaigns_fields__TtlActCost"><a name="campaigns_fields__TtlActCost"><!-- --></a>Total Actual Cost in Hierarchy</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Calculated field for the total amount of money spent to run a campaign
              hierarchy. (Read only) Salesforce automatically calculates this amount using all
              associated records regardless of whether you have read access to them. This field
              cannot be referenced in formulas for workflow rules, validation rules, field
              updates, or approval processes, but it can be referenced in custom formula fields.
              Updates to this field do not trigger workflow rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname" id="campaigns_fields__TtlBudgCost"><a name="campaigns_fields__TtlBudgCost"><!-- --></a>Total Budgeted Cost in Hierarchy</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Calculated field for the total amount of money budgeted for a campaign
              hierarchy. (Read only) Salesforce automatically calculates this amount using all
              associated records regardless of whether you have read access to them. This field
              cannot be referenced in formulas for workflow rules, validation rules, field
              updates, or approval processes, but it can be referenced in custom formula fields.
              Updates to this field do not trigger workflow rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Contacts in Campaign</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Number of individuals on accounts that are associated with the campaign.
              Salesforce automatically calculates this amount using all associated records
              regardless of whether you have read access to them. This field cannot be referenced
              in formulas for workflow rules, validation rules, field updates, or approval
              processes, but it can be referenced in custom formula fields. Updates to this field
              do not trigger workflow rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname" id="campaigns_fields__TtlCntcts"><a name="campaigns_fields__TtlCntcts"><!-- --></a>Total Contacts in Hierarchy</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Calculated field for number of contacts associated with the campaign hierarchy.
              (Read only) Salesforce automatically calculates this amount using all associated
              records regardless of whether you have read access to them. This field cannot be
              referenced in formulas for workflow rules, validation rules, field updates, or
              approval processes, but it can be referenced in custom formula fields. Updates to
              this field do not trigger workflow rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname" id="campaigns_fields__TtlConvtLeads"><a name="campaigns_fields__TtlConvtLeads"><!-- --></a>Total Converted Leads in Hierarchy</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Calculated field for the total number of leads associated with the campaign
              hierarchy that were converted into accounts, contacts, and opportunities. Salesforce
              automatically calculates this amount using all associated records regardless of
              whether you have read access to them. This field cannot be referenced in formulas
              for workflow rules, validation rules, field updates, or approval processes, but it
              can be referenced in custom formula fields. Updates to this field do not trigger
              workflow rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname" id="campaigns_fields__TtlExpctdRev"><a name="campaigns_fields__TtlExpctdRev"><!-- --></a>Total Expected Revenue in Hierarchy</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Calculated field for the total amount of money you expect to generate from a
              campaign hierarchy. (Read only) Salesforce automatically calculates this amount
              using all associated records regardless of whether you have read access to them.
              This field cannot be referenced in formulas for workflow rules, validation rules,
              field updates, or approval processes, but it can be referenced in custom formula
              fields. Updates to this field do not trigger workflow rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Leads in Campaign</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Number of potential opportunities (leads) associated with the campaign.
              Salesforce automatically calculates this amount using all associated records
              regardless of whether you have read access to them. This field cannot be referenced
              in formulas for workflow rules, validation rules, field updates, or approval
              processes, but it can be referenced in custom formula fields. Updates to this field
              do not trigger workflow rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname" id="campaigns_fields__TtlLeads"><a name="campaigns_fields__TtlLeads"><!-- --></a>Total Leads in Hierarchy</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Calculated field for the total number of leads associated with the campaign
              hierarchy. This number also includes converted leads. (Read only) Salesforce
              automatically calculates this amount using all associated records regardless of
              whether you have read access to them. This field cannot be referenced in formulas
              for workflow rules, validation rules, field updates, or approval processes, but it
              can be referenced in custom formula fields. Updates to this field do not trigger
              workflow rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname" id="campaigns_fields__TtlNumSent"><a name="campaigns_fields__TtlNumSent"><!-- --></a>Total Num Sent in Hierarchy</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Calculated field for the total number of individuals targeted by a campaign
              hierarchy, for example, the number of emails sent. (Read only) Salesforce
              automatically calculates this amount using all associated records regardless of
              whether you have read access to them. This field cannot be referenced in formulas
              for workflow rules, validation rules, field updates, or approval processes, but it
              can be referenced in custom formula fields. Updates to this field do not trigger
              workflow rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname" id="campaigns_fields__TtlOpptys"><a name="campaigns_fields__TtlOpptys"><!-- --></a>Total Opportunities in Hierarchy</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Calculated field for the total number of opportunities associated with the
              campaign hierarchy. (Read only) Salesforce automatically calculates this amount
              using all associated records regardless of whether you have read access to them.
              This field cannot be referenced in formulas for workflow rules, validation rules,
              field updates, or approval processes, but it can be referenced in custom formula
              fields. Updates to this field do not trigger workflow rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Responses in Campaign</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Calculated field for the total number of contacts and unconverted leads that
              have a <samp class="parmname">Member Status</samp> equivalent to “Responded” for the
              campaign. (Read only) Salesforce automatically calculates this amount using all
              associated records regardless of whether you have read access to them. This field
              cannot be referenced in formulas for workflow rules, validation rules, field
              updates, or approval processes, but it can be referenced in custom formula fields.
              Updates to this field do not trigger workflow rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname" id="campaigns_fields__TtlRspns"><a name="campaigns_fields__TtlRspns"><!-- --></a>Total Responses in Hierarchy</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Calculated field for number of contacts and unconverted leads that have a
              <samp class="parmname">Member Status</samp> equivalent to “Responded” for the campaign
              hierarchy. (Read only) Salesforce automatically calculates this amount using all
              associated records regardless of whether you have read access to them. This field
              cannot be referenced in formulas for workflow rules, validation rules, field
              updates, or approval processes, but it can be referenced in custom formula fields.
              Updates to this field do not trigger workflow rules.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Value Opportunities in Campaign</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">
              <p>Calculated field for the amount of all opportunities associated with the
                campaign, including closed/won opportunities. (Read only) Salesforce automatically
                calculates this amount using all associated records regardless of whether you have
                read access to them.</p>
              <p id="campaigns_fields__multi_currency_display"><a name="campaigns_fields__multi_currency_display"><!-- --></a>For organizations using multiple
                currencies, opportunity amounts are converted to the campaign currency. If your
                currency does not match the campaign currency, the amount is converted to your
                currency and displays in parentheses.</p>
              <p style="margin-bottom:0;">For organizations using advanced
                currency management, opportunity amounts are converted to the campaign currency
                via dated exchange rates. If the campaign currency does not match your currency,
                the total of the opportunity amounts are converted using standard exchange rates,
                not dated exchange rates, and that amount displays in parentheses.</p>
              <p style="margin-bottom:0;"> This field
                cannot be referenced in formulas for workflow rules, validation rules, field
                updates, or approval processes, but it can be referenced in custom formula fields.
                Updates to this field do not trigger workflow rules.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname" id="campaigns_fields__TtlValOpptys"><a name="campaigns_fields__TtlValOpptys"><!-- --></a>Total Value Opportunities in Hierarchy</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">
              <p>Calculated field for total amount of all opportunities associated with the
                campaign hierarchy, including closed/won opportunities. (Read only) Salesforce
                automatically calculates this amount using all associated records regardless of
                whether you have read access to them.</p>
              <p>All campaigns in a hierarchy must use the
                same currency. </p>
              <p>For organizations using multiple currencies, opportunity
                amounts are converted to the campaign currency. If your currency does not match the
                campaign currency, the amount is converted to your currency and displays in
                parentheses.</p>
              <p style="margin-bottom:0;" id="campaigns_fields__acm_display"><a name="campaigns_fields__acm_display"><!-- --></a>For organizations using advanced currency
                management, opportunity amounts are converted to the campaign currency via dated
                exchange rates. If the campaign currency does not match your currency, the total
                of the opportunity amounts are converted using standard exchange rates, not dated
                exchange rates, and that amount displays in parentheses.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Value Won Opportunities in Campaign</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">
              <p>Calculated field for amount of all closed/won opportunities associated with the
                campaign. (Read only) Salesforce automatically calculates this amount using all
                associated records regardless of whether you have read access to them.</p>
              <p>For
                organizations using multiple currencies, opportunity amounts are converted to the
                campaign currency. If your currency does not match the campaign currency, the
                amount is converted to your currency.</p>
              <p style="margin-bottom:0;">For organizations using advanced
                currency management, opportunity amounts are converted to the campaign currency
                via dated exchange rates. If the campaign currency does not match your currency,
                the total of the opportunity amounts are converted using standard exchange rates,
                not dated exchange rates, and that amount displays in parentheses. This field
                cannot be referenced in formulas for workflow rules, validation rules, field
                updates, or approval processes, but it can be referenced in custom formula fields.
                Updates to this field do not trigger workflow rules.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname" id="campaigns_fields__TtlValWonOpptys"><a name="campaigns_fields__TtlValWonOpptys"><!-- --></a>Total Value Won Opportunities in Hierarchy</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">
              <p>Calculated field for amount of all closed/won opportunities associated with the
                campaign hierarchy. (Read only) Salesforce automatically calculates this amount
                using all associated records regardless of whether you have read access to
                them.</p>
              <p>All campaigns in a hierarchy must use the same currency. </p>
              <p>For
                organizations using multiple currencies, opportunity amounts are converted to the
                campaign currency. If your currency does not match the campaign currency, the
                amount is converted to your currency.</p>
              <p style="margin-bottom:0;">For organizations using advanced
                currency management, opportunity amounts are converted to the campaign currency
                via dated exchange rates. If the campaign currency does not match your currency,
                the total of the opportunity amounts are converted using standard exchange rates,
                not dated exchange rates, and that amount displays in parentheses. This field
                cannot be referenced in formulas for workflow rules, validation rules, field
                updates, or approval processes, but it can be referenced in custom formula fields.
                Updates to this field do not trigger workflow rules.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname" id="campaigns_fields__TtlWonOpptys"><a name="campaigns_fields__TtlWonOpptys"><!-- --></a>Total Won Opportunities in Hierarchy</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Calculated field for the total number of won opportunities associated with the
              campaign hierarchy. Salesforce automatically calculates this amount using all
              associated records regardless of whether you have read access to them. This field
              cannot be referenced in formulas for workflow rules, validation rules, field
              updates, or approval processes, but it can be referenced in custom formula fields.
              Updates to this field do not trigger workflow rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e73 ">
              <samp class="parmname">Type</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e76 ">Type of campaign, for example, Direct Mail or Referral Program. Entry is
              selected from a picklist of available values, which are set by an administrator.
              Each picklist value can have up to 40 characters.</td>

          </tr>
        </tbody>
      </table>