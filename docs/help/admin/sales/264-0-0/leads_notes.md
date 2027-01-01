---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07b4f0addb36c8f9292786ff59749e1cab74a518b3486629a8380b54be717aa9
title: Considerations for Converting Leads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/leads_notes.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.leads_notes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a30410ccc3217da7d69f52dbd25d6a7dd98ef127c13fcd2b8b86b3e6e433a400
description: Learn what happens to qualified leads when you convert them to accounts, contacts, and opportunities.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Converting Leads

Learn what happens to qualified leads when you convert them to accounts, contacts, and opportunities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Pro Suite</strong>, and <strong>Developer</strong> Editions with Sales</td></tr></tbody></table>

When you convert qualified leads, Salesforce moves any campaign members to the new contacts. The leads become read-only records, unless your administrator gives you permission to edit them.

Salesforce attaches all activities from the converted lead to the resulting account, contact, and opportunity, except activities initiated from a Sales Engagement cadence. If you delete one of these activities from any of the resulting records, Salesforce also removes it from the other records. To restore an activity to all resulting records, remove it from the recycle bin. You can assign the owners of these new records, and schedule follow-up tasks. When you assign new owners, only the open activities are assigned to the new owner. If you have custom lead fields, that information can be inserted into custom account, contact, or opportunity fields. Your admin can also set up your custom lead fields to populate custom account, contact, and opportunity fields automatically. You can’t view converted leads, unless your admin has assigned you the View and Edit Converted Leads permission. However, converted leads do appear in lead reports. Salesforce updates the Last Modified Date and Last Modified By system fields on converted leads when picklist values included on converted leads are changed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:9.737098344693282%">
        <col style="width:90.26290165530672%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Apex Triggers</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>During lead conversion, triggers fire. Universally required custom fields and
              validation rules are enforced.</p>
            <p>When updating a lead, triggers that cause the lead to
              convert can cause a warning. The warning indicates that the lead is no longer
              accessible to the user because it’s been converted to a contact. Refer to the new
              contact instead.</p>
            <p>If the Require Validation for Converted Leads checkbox on the
              Lead Settings page is deselected, Salesforce ignores lookup filters when converting
              leads.</p>
            <p style="margin-bottom:0;">Converting leads with many associated events and tasks, or converting
              leads to accounts or contacts, can result in Apex governor limit errors, especially
              if there are triggers on the objects. See <a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm" target="_blank">Apex Governor Limits</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Campaigns</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>A lead can match an existing contact. If both records are linked to the same
              campaign, the campaign member status is determined by whichever is further along in
              the campaign lifecycle. For example, if the lead member status is “sent” and the
              contact member status is “responded”, the responded value is applied to the
              contact.</p>
            <p>Related campaign information is always associated with the new contact
              record, regardless of the user's sharing access to the campaign.</p>
            <p style="margin-bottom:0;">When more
              than one campaign is associated with a lead, the most recently associated campaign
              is applied to the Primary Campaign Source field for the opportunity, regardless of
              the user's sharing access to the campaign.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Chatter</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">When you convert a lead to an existing account, you don’t automatically follow
            that account. However, when you convert the lead to a new account, you automatically
            follow the new account, unless you disabled feed tracking for accounts in your Chatter
            settings.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Contacts to Multiple Accounts</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">If your organization uses Contacts to Multiple Accounts, when you convert a lead
            to an existing contact, Salesforce creates a relationship record that connects the
            contact to the lead’s account.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Divisions</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">The new account, contact, and opportunity are assigned to the same division as
            the lead. If you update an existing account during lead conversion, the account’s
            division isn’t changed, and the new contact and opportunity inherit the account’s
            division.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Duplicate Management</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span>When you convert leads to contacts or accounts, the
              process sometimes creates duplicate records. If so, we show you a warning. Custom warnings
              set up by your administrator don’t appear during lead conversion. When you begin to
              convert a lead, possible matches appear based on matching rules using standard fields.
              When you click <strong class="uicontrol">Convert</strong>, additional matches can appear based on
              matching rules using custom fields. How these duplicate records are handled depends on how
              your Salesforce admin has set up Apex Lead Convert and Duplicate Management. For example,
              your administrator can require that you resolve the duplicates before you finish
              converting. If your admin has created any cross-object duplicate rules, they aren't
              triggered during lead conversion.</span>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Enterprise Territory Management</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Filter-based opportunity territory assignment isn’t triggered when an opportunity
            is created through lead conversion.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Existing Accounts and Contacts</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>When updating existing accounts or contacts during lead conversion, the values of
              mapped lead fields don’t overwrite the values of the mapped account and contact
              fields.</p>
            <p>If existing accounts and contacts share the names specified on the leads,
              you can choose to update the existing accounts and contacts. Salesforce adds
              information from the lead into empty fields on the contact and account. Salesforce
              doesn’t overwrite existing account and contact data with any lead data.</p>
            <p>For
              the composite address field, which is made up of several individual fields,
              Salesforce only adds information to empty individual fields on the contact and
              account. </p>
            <p>When the State and Country/Territory picklists are enabled, the
              State/Province and Country fields on the lead only transfer to the existing contact
              when both the State/Province and Country fields on the contact aren't set.</p>
            <p style="margin-bottom:0;">Be
              sure to verify the resulting data on the contact and account after lead
              conversion.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Health Cloud</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">The fields Specialty and Birth Date are available for use only in Health Cloud.
            They don’t map to any fields when you convert a lead because they don’t have
            equivalents on an account, contact, or opportunity.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">List Emails</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">When a lead converts, list email activities associated with the lead become
            associated with the contact but aren’t associated with the resulting
            opportunity.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Local Lead Names</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Company Name (Local) on the lead automatically maps to Account Name (Local),
            along with their associated standard name fields.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">New Accounts and Contacts</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">When new accounts or contacts are created during lead conversion, the values of
            mapped lead fields overwrite the default values of the mapped account and contact
            fields.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Opportunity Contact Roles</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">If there are required custom fields added to the Opportunity Contact Role object,
            users can't create opportunities during lead conversion. Because there's no field
            mapping between leads and opportunity contact roles, the required custom field can't
            be populated.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Person Accounts</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>With person accounts enabled, you can convert leads to either person accounts or
              business accounts. In Lightning Experience, leads that don’t have a value in the
              Company field are converted to person accounts. Leads that do have a value in the
              Company field are converted to business accounts. In Salesforce Classic and the
              Salesforce mobile app, leads without company information can still be converted to an
              existing business account.</p>
            <p>To differentiate leads that convert to person accounts
              from leads that convert to business accounts, use different lead record types and
              page layouts. Specifically, remove the Company field from the page layouts for leads
              that convert to person accounts. Then, make the Company field required on the page
              layouts for leads that convert to business accounts.</p>
            <p style="margin-bottom:0;">In the Salesforce mobile
              app, you can't convert a lead to a person account if the person account name already
              exists.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Record Types</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>If the lead has a record type, the default record type of the user converting the
              lead is assigned to records created during lead conversion.</p>
            <p>The default record type
              of the user converting the lead determines the lead source values available during
              conversion. If the desired lead source values aren’t available, add the values to
              the default record type of the user converting the lead.</p>
            <p style="margin-bottom:0;">For accounts, users
              can set an overall default record type as well as subdefault record types for
              business accounts and person accounts. When converting leads, the overall default
              record type is used. Lead conversion doesn’t use subdefault record
              types.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Salesforce to Salesforce</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">When you convert a lead, Salesforce to Salesforce inactivates the shared record
            and updates the External Sharing related list in your connection's lead record with an
            Inactive (converted) status. Due to inactivation of the shared record, changes to the
            Lead Status during conversion aren't reflected in your connection's lead
            record.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Search</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Whether a converted lead is searchable differs for Salesforce Classic and
              Lightning Experience.</p>
            <p>Salesforce Classic: After converting a lead, it’s no longer
              searchable. However, the new account, contact, or opportunity record created from
              the converted lead is searchable.</p>
            <p style="margin-bottom:0;">Lightning Experience: The converted lead
              record and the newly created account, contact, or opportunity record are searchable.
              However, you can’t access the converted lead record from the search results page to
              view or edit it. As you type the lead name in the search box, you might see search
              suggestions for leads that you already merged as duplicates. A delay in removing
              these converted leads from the search index causes this issue.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Standard and Custom Lead Fields</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>The system automatically maps standard lead fields to standard account, contact,
              and opportunity fields.</p>
            <p>For custom lead fields, your administrator can specify how
              they map to custom account, contact, and opportunity fields.</p>
            <p>The system
              assigns the default picklist values for the account, contact, and opportunity when
              mapping standard lead picklist fields that are blank. If your organization uses
              record types, blank values are replaced with the default picklist values of the new
              record owner.</p>
            <p>Converting a lead sets the Unread field to false.</p>
            <p style="margin-bottom:0;">The
              lead's ConvertedDate field contains the date the lead was converted based on the
              current date in Greenwich Mean Time (GMT). This field appears in some reports and
              shows the GMT date not adjusted to the user's local time zone. The value stored in
              the lead's CreatedDate field includes both the date and time and is converted to the
              user's time zone.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Workflow</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>You can't convert a lead that’s associated with an active approval process or has
              pending workflow actions. </p>
            <p>Converting a lead to a person account doesn’t trigger
              workflow rules.</p>
            <p>When a lead is converted by someone who isn't the lead owner,
              all workflow tasks associated with the lead that are assigned to that user, except
              email alerts, are reassigned to the lead owner. Workflow tasks assigned to users
              other than the lead owner and lead converter aren't changed.</p>
            <p style="margin-bottom:0;">If validation and
              triggers for lead conversion are enabled, then converting a lead can trigger a
              workflow action on a lead. For example, if an active workflow rule updates a lead
              field or transfers the owner of a lead, that rule can trigger when the lead is
              converted. However, because of the conversion, the lead isn’t visible on the Leads
              tab. Allow the workflow process to finish before updating lead fields, otherwise
              save or lead convert fails. A workflow rule can create a task because of a lead
              conversion. In that case, Salesforce assigns the task to the new contact and relates
              it to the associated account or opportunity.</p>
          </td>

        </tr>
      </tbody>
    </table>

When you convert a lead, files and related records attached to the lead are attached to the resulting contact, account, and opportunity records. Items from the following related lists on leads are carried over to the new or existing contact, account, and opportunity during lead conversion.

    
| Lead Related List | Contact | Account | Person Account | Opportunity |
| --- | --- | --- | --- | --- |
| Open Activities | Yes | Yes | Yes | Yes |
| Activity History | Yes | Yes | Yes | Yes |
| Campaign History | Yes | No | Yes | No |
| HTML Email Status | Yes | No | Yes | No |
| Notes and Attachments | Yes | No | Yes | No |
| Files | Yes | Yes | Yes | Yes |
| Notes (new) | Yes | Yes | Yes | No |
| Content Deliveries | Yes | No | No | No |
| Social Posts | Yes. When Social Customer Service is turned on. | No | Yes. When Social Customer Service is turned on. | No |
| Social Personas | Yes. When Social Customer Service is turned on. | No | Yes. When Social Customer Service is turned on. | No |
| Marketing Actions | Yes | No | Yes | No |

Other related records from custom objects aren’t attached to the resulting contact, account, and opportunity records.

#### See Also

- [Convert Qualified Leads](https://help.salesforce.com/s/articleView?id=sales.leads_convert.htm&release=264.0.0&type=5 "Keep the sales process moving when you qualify a lead and then convert it to a contact. Relate that contact to either an existing account in Salesforce, or an account that you create. And if the lead you’re converting results in a deal that looks promising, create an opportunity record at the same time.")
- [Troubleshoot Lead Conversion](https://help.salesforce.com/s/articleView?id=sales.leads_convert_correct_issues.htm&release=264.0.0&type=5 "If a lead doesn’t convert, try these tips to correct the issue.")