---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd520df161026c1b0e5ce7b2fb14c0efb0130efb7629913c1cdbc35d3e656a32
title: Opportunity Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/opp_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.opp_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fc47d47939c70eed665f228b51c71f1786bf4657fb6dd9c7c8437b9cbd30b5d
description: The fields for opportunities contain a range of information to help you track your pending and potential sales. Depending on your page layout and field-level security settings, some fields aren’t visible or editable.
products:
  - Sales Cloud
release: "264"
---
# Opportunity Fields

The fields for opportunities contain a range of information to help you track your pending and potential sales. Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The available fields vary according to your Salesforce edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38090e58">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38090e61">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Account Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 "><strong>Required</strong>. The name of the account that the opportunity is linked to. You
              can enter the account name or select the account by using the lookup icon. If you
              change the account for an opportunity that has partners, all partners are deleted
              from the Partners related list.</td>

          </tr>
          <tr class="" id="opp_fields__amount">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">
              <p>The estimated total sale amount. If you’re using multiple currencies, the
                amount is shown in your personal currency. To track the amount in different
                currency, use the Opportunity Currency picklist. </p>
              <p style="margin-bottom:0;">For opportunities with products,
                the amount is the sum of the related products. You can edit the amount only if the
                opportunity has no products. To change the amount for an opportunity that contains
                products, edit the sales price or quantity of the related products.</p>
              <p style="margin-bottom:0;">When you
                change the price book for an opportunity that has products, all products are deleted
                from the Products related list. The value in the opportunity’s Amount field doesn't
                change. After the products are removed, you can edit the amount value.</p>
            </td>

          </tr>
          <tr class="" id="opp_fields__close_date">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Close Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">
              <p><strong>Required</strong>. The date when you plan to close the opportunity. You can enter
                a date or select a date from the calendar that shows when you put your cursor in the
                field. </p>
              <p>Opportunities with a Close Date in a given period tally in the forecast
                for that period, unless you assign them to the Omitted category or you forecast by
                schedule or product date. </p>
              <p style="margin-bottom:0;" id="opp_fields__stage_sets_close_date"><a name="opp_fields__stage_sets_close_date"><!-- --></a>When you set an open
                opportunity’s stage to a type of Closed/Won, if the original date was in the
                future, the Close Date is set to the current date in Coordinated Universal Time
                (UTC). At certain times of day, UTC differs by one day from your time zone. If the
                Close Date is in the past when the opportunity is closed, the date doesn’t change.
                To save an opportunity when you don’t know the close date, enter a date in the
                future. Then, edit the close date as needed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Contract</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">The contract that the opportunity is linked to.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Created By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">The user who created the opportunity, with the creation date and time. (Read
              only)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Custom Links</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">List of custom links for opportunities that your Salesforce admin has set up.
              Available only in Salesforce Classic.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">Description of the opportunity. Up to 32 KB of data is available. In reports,
              only the first 255 characters appear.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Expected Revenue</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">Calculated revenue based on the Amount and Probability fields.</td>

          </tr>
          <tr class="" id="opp_fields__forecast_category">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Forecast Category</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">Forecast category name shown in reports, opportunity detail and edit pages,
              opportunity searches, opportunity list views, and the forecasts page. The setting
              for an opportunity is tied to its stage. You can rename the default forecast
              categories. However, you can’t delete or deactive them. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Last Amount Changed History</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">This read-only field references the OpportunityHistory record that contains information
              about when the Amount field was last updated in Winter ’21 or later. Information includes the
              date and time of the change and the user who made the change.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Last Close Date Changed History</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">This read-only field references the OpportunityHistory record that contains information
              about when the Close Date field was last updated in Winter ’21 or later. Information includes
              the date and time of the change and the user who made the change.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Last Modified By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">User who last changed the opportunity fields, including modification date and time.
              This field doesn’t track changes made to related list items on the opportunity. (Read
              only)</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Lead Source</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">The source of the opportunity, such as an advertisement, a partner, or the web.
              Entry is selected from a picklist of available values, which an admin sets. Each
              picklist value can have up to 40 characters.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Next Step</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">Description of the next task to close the opportunity. You can enter up to 255
              characters.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Opportunity Currency</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">
              <p>The default currency for all currency amount fields in the opportunity. Amounts
                are shown in the opportunity currency, and are also converted to the user’s personal
                currency. Available only when you enable multiple currencies. </p>
              <p style="margin-bottom:0;">For opportunities
                with products, the currency is tied to the currency of the associated price book.
                To edit this field, you must first delete the products.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Opportunity Division</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">
              <p>The division to which the opportunity belongs. This value is inherited from the
                related account. </p>
              <p style="margin-bottom:0;">Available only when divisions are used to segment
                data.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Opportunity Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 "><strong>Required</strong>. The name of the opportunity, for example, Acme.com - Office
              Equipment Order. You can enter up to 120 characters.</td>

          </tr>
          <tr class="" id="opp_fields__owner">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Opportunity Owner</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">The assigned owner of an opportunity. Not available in Personal
              Edition.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Opportunity Record Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">The name of the field that determines what picklist values are available for
              the record. The record type is sometimes associated with a sales process. Available
              in Professional, Enterprise, Unlimited, Performance, and Developer Editions.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Partner Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">The read-only field that indicates that a partner user owns the
              opportunity.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Primary Campaign Source</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">
              <p>The name of the campaign responsible for generating the opportunity. </p>
              <p>For
                opportunities created during lead conversion, this field is automatically filled
                in with the campaign name from the lead. If the lead has multiple associated
                campaigns, the campaign with the most recently updated member status is inserted
                into the opportunity.</p>
              <p style="margin-bottom:0;">For opportunities with multiple influential campaigns,
                click <strong class="uicontrol">Edit</strong> next to the primary campaign in the Campaign
                Influence related list on the opportunity detail page and select the Primary
                Campaign Source checkbox. The campaign is shown in the Primary Campaign Source
                field on the opportunity.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Private</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">
              <p>Indicates that the opportunity is private. Only the record owner, users above
                that role in the hierarchy, and admins can view, edit, or report on private
                opportunities. Not available in Group or Personal Editions. Private opportunities
                don’t trigger Big Deal alerts, workflow rules, or after-save record-triggered flows.
                Private opportunities count toward your forecasts only if Salesforce Forecasting is
                enabled. Users with the View All Forecasts permission can see private opportunities
                within the Forecasts tab.</p>
              <p style="margin-bottom:0;">When you mark opportunities
                <kbd>Private</kbd>, opportunity teams, opportunity splits, and
                sharing are removed. (The owner of a private opportunity receives 100% of split
                types that total that amount.)
              </p>
            </td>

          </tr>
          <tr class="" id="opp_fields__probability">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Probability</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">
              <p>The likelihood that the opportunity will close, stated as a percentage.</p>
              <p style="margin-bottom:0;">The
                probability value is always updated by a change in the stage value, even if the
                Probability field is marked as read only on your page layout. Users with edit
                access to this field can override the value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Quantity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">The total of all Quantity field values for all products in the Products related
              list if the opportunity has products. General use field if the opportunity has no
              products. </td>

          </tr>
          <tr class="" id="opp_fields__stage">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Stage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">
              <p><strong>Required</strong>. The current stage of opportunity based on selections you make
                from a predefined list, such as Prospect or Proposal. Entry is selected from a
                picklist of up to 100 available values, which are set by an admin. Each picklist
                value can have up to 40 characters. </p>
              <p style="margin-bottom:0;">Your admin correlates the values in this
                picklist with Forecast Category values that determine how the opportunity
                contributes to your forecast.</p>
              <p style="margin-bottom:0;">When you set an open opportunity's stage to a
                type of Closed/Won, the Close Date is set to the current date in Coordinated
                Universal Time (UTC) if the original date was in the future. At certain times of
                day, UTC differs by one day from your time zone. If the close date was in the past
                when the opportunity is closed, the date doesn’t change.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Synced Quote</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">The quote synced to the opportunity. Only one quote can sync to the opportunity
              at a time.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Territory </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">The territory with which the opportunity is associated. Available only if
              territory management is enabled.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e58 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38090e61 ">The type of opportunity, such as Existing Business or New Business. Entry is
              selected from a picklist of available values, which are set by an admin. Each
              picklist value can have up to 40 characters.</td>

          </tr>
        </tbody>
      </table>