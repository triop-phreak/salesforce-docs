---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff0ed16301122cacdf631d80c496834abd362eba7e5dbf85afc5fa2d59eee25f
title: Considerations for Using Person Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_person_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_person_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b71396194111eefe60ade06b093544ba0d22d94470a9279c5d908e08604f7c15
description: Review how person accounts differ from business accounts and contacts.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Using Person Accounts

Review how person accounts differ from business accounts and contacts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Business accounts available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Business accounts available in: all editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Person accounts available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Person accounts available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:75%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28697e85">Product or Feature</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28697e88">Consideration</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Account Engagement</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Person accounts are supported in Account Engagement and Sales Emails and Alerts, but the integration requires additional configuration. See <a href="https://help.salesforce.com/articleView?id=pardot_sf_connector_person_accounts_parent.htm&amp;language=en_US" target="_blank">Person Account Syncing with Salesforce</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Account merge</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Person accounts can be merged only with other person accounts. You can’t merge person accounts that are enabled as portal or Experience Cloud site users. See <a href="https://help.salesforce.com/s/articleView?id=sales.account_merge.htm&amp;release=264.0.0&amp;type=5" title="Keep your records clean and free of duplicates so you can reach more customers and maintain better relationships with them.">Merge Duplicate Accounts</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Account Quick Create</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">On the accounts page in Salesforce Classic, fields in the Quick Create area depend on whether the default record type is set to person account or business account.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Accounts</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>Person accounts can’t be included in account hierarchies. To allow users to include person accounts in contact hierarchies, turn on the Reports To field. </p>
            <p>Person accounts can’t be parent accounts of other accounts or of contacts. However, you can use
              Contacts to Multiple Accounts to create indirect relationships between a person
              account and another person account, business account, or contact. And, you can use
              the Reports To field to create associations between person accounts and other person
              accounts and contacts in a reporting structure.</p>
            <p style="margin-bottom:0;">In Lightning Experience orgs where Shared Activities isn’t enabled, activity visibility differs for an activity associated with a person account through the <samp class="parmname">Name</samp> field. In this case, the activity is visible in the person account’s Activity Timeline only. It isn’t visible in activity related lists: Open Activities and Activity History.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Activities</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>Person accounts can be associated with events or tasks by using the Name or the Related To field.</p>
            <p>Person accounts can be invited to events.</p>
            <p style="margin-bottom:0;">For users to request a meeting with a person account, the Email field must be included in the person account page layout.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Approval processes</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">When creating approval processes for person accounts, the Account Name field isn’t accepted as a valid entry criteria. Use the First Name and Last Name fields instead.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Assets</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">On assets, person accounts can be entered in the Account field, the Contact field, or both.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Campaigns</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>Person accounts can be added to campaigns and have a Campaign History related list.</p>
            <p style="margin-bottom:0;">If an admin creates a Contact related list based on a custom lookup relationship, the Add to Campaign row-level action isn’t displayed on person accounts. To see the full related list and access the Add to Campaign mass action, click <strong class="uicontrol">View All</strong>. This procedure applies to Lightning Experience and the Salesforce mobile app. (The Add to Campaign action isn’t available in Salesforce Classic.)</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Cases</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">On cases, person accounts can be entered in the Account Name field, the Contact Name field, or both.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Chatter feed tracking</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">When you follow person accounts, you follow the account fields, but not the contact fields.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Experience Cloud sites and portals</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>Person accounts can be enabled as users for customer Experience Cloud sites and portals.</p>
            <p>Person accounts can’t be enabled as users for partner Experience Cloud sites and portals because partners represent companies, not individuals. Similarly, person accounts can’t be used with Lightning External Apps Plus licenses.</p>
            <p style="margin-bottom:0;"><a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_personaccountownerpoweruser.htm" target="_blank">Person account owner power users</a> can be configured to allow your site to accommodate the number of users or roles that are needed. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Contacts</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>When you look up a Contact in Lightning Experience, Person Account records don't appear in the Instant Results list, and in Global Search results when scoped to Contact. To receive Person Account records, scope to the Account object.</p>
            <p style="margin-bottom:0;">The Account Name field must be accessible on the Contact object to view person accounts related to contacts. If not, the contact record is accessible, but the related person account is not.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Contacts to Multiple Accounts</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">With Contacts to Multiple Accounts, a person account can be either a related contact on a business account or a related account on a contact. A person account can also be related to another person account as either a related contact or related account. Person accounts are always indirectly related to other accounts or contacts.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Custom fields</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Custom fields with the <samp class="filepath">__pc</samp> suffix are Person Account custom fields on
            the Contact object. These fields aren’t supported for Einstein predictions.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Custom objects</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Custom objects with relationships to either accounts or contacts can be added as related lists on person accounts.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Duplicate management</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Duplicate rules and the Potential Duplicates component support person accounts.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Email</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>As with contacts, you can send individual emails and group emails to person accounts.</p>
            <p style="margin-bottom:0;">In Lightning Experience, you can send list emails to person accounts from Contact list views but not Account list views.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Email integration</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>These Salesforce email integration features support person accounts.</p>
            <ul>
              <li>Gmail integration</li>
              <li>Outlook integration</li>
              <li>Lightning Sync</li>
              <li>Salesforce Inbox</li>
              <li>Salesforce for Outlook</li>
              <li>Connect Offline</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Encryption</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>When person accounts are enabled, encrypting some account fields encrypts the
              equivalent contact fields, and vice versa.</p>
            <p style="margin-bottom:0;">See the <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations_general.htm&amp;type=5&amp;language=en_US" target="_blank">General Shield Platform Encryption
                Considerations</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Field history</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>Account and contact fields that appear on person account records can be tracked using the account field history settings. Person account field history is then captured in the Account History related list, the Account History report, and field audit trails.</p>
            <p style="margin-bottom:0;">Field history for accounts tracks both business accounts and person accounts. For more information, see Track Field History for Standard Objects.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Fields</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>Most standard account and contact fields and all custom account and contact fields
              are available for person account page layouts.</p>
            <p>To set field-level security on a Person Account field, set security on the
              corresponding Contact field. The Person Account field inherits the same security
              setting from the Contact field. You can't specify a different security setting on a
              Person Account field compared to the corresponding Contact field.</p>
            <p>Person accounts don’t support certain business account fields (such as Parent
              Account) and some contact fields. See <a href="https://help.salesforce.com/s/articleView?id=sales.account_fields&amp;type=5&amp;language=en_US" target="_blank">Account Fields</a>.</p>
            <p>If your org uses person accounts, the Account Fields page lists both person account
              and business account fields. Person accounts use a combination of account and
              contact fields. These contact fields are available for person accounts, but not for
              business accounts.</p>
            <ul>
              <li>Fields in the Account Standard Fields list that display with a person account
                icon.</li>

              <li>Fields in the Contact Custom Fields &amp; Relationships list.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Formula fields</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Custom formula fields from contacts can’t be referenced through person accounts. For more information, see <a href="https://help.salesforce.com/apex/HTViewSolution?urlname=Using-custom-formula-fields-with-person-accounts&amp;language=en_US" target="_blank">Using custom formula fields with person accounts</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Geocodes</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Geocodes for addresses can’t be added to person accounts using data integration rules. You can use a third-party service, or, if you know the geocodes for your person account records, the API can be used to add them.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Icons</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>In Salesforce Classic, person accounts have a person icon (<span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/perAccounts16.png" alt="Person Account"></span>), whereas business accounts have a folder icon (<span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/accounts16.png" alt="Account"></span>).</p>
            <p style="margin-bottom:0;">In Lightning Experience, person accounts have a person with a building icon (<span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/person_account_icon_sfx.png" alt="Lightning person account icon"></span>), while business accounts have a building icon (<span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/lex_account_icon.png" alt="Lightning account icon"></span>).</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Lead conversion</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>
              <span id="account_person_behavior__LeadConvert"><a name="account_person_behavior__LeadConvert"><!-- --></a>In Lightning Experience, leads that don’t have a value in the Company
                field are converted to person accounts. Leads that do have a value in the Company
                field are converted to business accounts.</span>
            </p>
            <p style="margin-bottom:0;">In Salesforce Classic and the Salesforce mobile app, you can convert leads without
              company information to an existing business account even if person accounts are
              enabled.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Lightning pages</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>To display a custom Lightning page for person accounts, create a custom account record page, then assign it to the person account record type. </p>
            <p style="margin-bottom:0;">Suppose that an admin creates a Lightning page for accounts and assigns it as the default for an org or an app. That page becomes the org or app default for both business accounts and person accounts.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">List views</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>Person accounts appear in all but these account and contact list views.</p>
            <ul>
              <li>Recent Contacts on the Contacts home page in Salesforce Classic</li>
              <li>Recent Contacts on the Contacts home page in Lightning Experience</li>
              <li>Recently Viewed Contacts on the Contacts home page in Lightning Experience</li>
            </ul>
            <p style="margin-bottom:0;">An admin can show which records are person accounts by adding the Is Person Account field to the list of fields to display. To include or exclude person accounts from a list view, add the Is Person Account field to the filter criteria.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Marketing </td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Person accounts aren't supported in Marketing Cloud. <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_considerations.htm&amp;language=en_US" target="_blank">See Considerations for Managing Consent Data in
              Marketing Cloud</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Marketing Engagement</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Person accounts are supported, but additional configuration is required. <a href="https://www.salesforce.com/products/marketing-cloud/overview/" target="_blank">More information</a></td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">News</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Account news is available only for business accounts.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Opportunity Contact Roles</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">You can relate person accounts to opportunities using the Contact Roles related list.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Packages</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>You can include person account components and attributes in managed and unmanaged packages.</p>
            <p style="margin-bottom:0;">If you removed Middle Name, Suffix, or Informal Name from a person account object or any person object including Contact, Lead, or User, those fields are still always available in Apex when it runs in a managed package.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Page layouts</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>Person accounts have their own page layouts, which can include account and contact fields, account custom links, and account and contact related lists.</p>
            <p style="margin-bottom:0;">Person accounts page layouts don’t support the Parent Account field. See <a href="https://help.salesforce.com/s/articleView?id=sales.account_fields&amp;type=5&amp;language=en_US" target="_blank">Account Fields</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Partners</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">In Salesforce Classic, you can use the Partners related list to relate person accounts to each other. We recommend that you rename the Partners related list to reflect how your person accounts are connected.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Process Builder</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Creating or editing a person account triggers Process Builder processes.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Quick actions</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Custom actions can be defined for Person Accounts but with some exceptions. For details, see Action Limits and Limitations.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Record types</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Admins can configure multiple record types for person accounts. You can change an account’s record type from a business account to a business account or from a person account to a person account. However, changing an account’s record type from a business account to a person account, or vice versa, requires using the API.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Renamed tabs and standard fields</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>To customize the names of tabs and fields displayed on person account records, an admin must customize the account and contact tabs and fields.</p>
            <p style="margin-bottom:0;">Renaming person accounts has differing effects on the entity history label between Salesforce Classic and Lightning Experience. In Lightning Experience, the person account history label is fixed as “Person Account History.” In Salesforce Classic, the entity history label is renamed to “[new entity name] History.”</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Reports To field</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>The Reports To field on the Person Account object allows users to associate person
              accounts and contacts with other person accounts and contacts in a reporting
              structure. Enabling this field can affect integrations, workflows, or validations
              that use the Reports To field on Contact.</p>
            <p>Before separating a person account into a business account and a contact, ensure
              that the Reports To field is empty. </p>
            <p style="margin-bottom:0;">Person accounts can’t report to themselves or to contacts or person accounts lower
              in the hierarchy.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Sales Dialer</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Users can use Sales Dialer to make and receive calls for person accounts.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Sales Cloud Einstein</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Einstein Activity Capture can automatically log emails and events for person accounts. Other Sales Cloud Einstein features, such as Account Insights and Automated Contacts, are currently only available with business accounts and contacts.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Salesforce to Salesforce</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Person account records can be shared using Salesforce to Salesforce. For more information, see Best Practices for Mapping Fields in Salesforce to Salesforce.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Salutation field</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Globally replacing salutation values on the Person Account object via the Object Manager replaces salutations on contact records, but not on person account records. To globally replace salutation values on all person account and contact records, update the Salutation field values via the API. You can also manually update salutation values on individual person account records via the UI.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Search</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>In Lightning Experience and the Salesforce mobile app, person accounts appear in both account and contact search results. In Salesforce Classic, person accounts appear only in account search results.</p>
            <p>To help users differentiate person accounts from business accounts in search results, admins can add the Is Person Account field to the appropriate search layout.</p>
            <p style="margin-bottom:0;">You can configure person accounts with an account configuration in Search Manager, but you can’t configure fields that are specific to person accounts such as Email. Contact configurations don’t affect person accounts.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Self-registered users</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">When users self-register, admins can choose to save them as contacts under a business account or create a person account for each self-registered user.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Self-service portal</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">You can enable person accounts as users for a Self-Service portal.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Sharing settings</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">
            <p>If person accounts are enabled, the organization-wide default sharing must be set in one of these two ways. </p>
            <ul>
              <li>Contacts are set to Controlled by Parent</li>
              <li>Accounts and contacts are both set to Private</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Social accounts, contacts, and leads</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">As with contacts, you can link person accounts to social network profiles.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Storage</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Person accounts count against both account and contact storage, because each person account consists of one account and one contact.</td>

        </tr>
        <tr class="">
          <td data-label="Product or Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e85 ">Workflow rules</td>

          <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28697e88 ">Creating or editing a person account triggers account workflow rules.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person.htm&release=264.0.0&type=5 "By default, Salesforce accounts are business accounts. Business accounts store information about companies or other entities. Person accounts extend the standard business-to-business account functionality by allowing you to store information about individual consumers. Person accounts combine certain account fields and contact fields into one record. You can use both business accounts and person accounts in the same org.")
- [Person Accounts Implementation Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/impl_person_accounts.pdf)