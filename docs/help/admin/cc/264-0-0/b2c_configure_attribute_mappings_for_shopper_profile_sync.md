---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d37f937d5d7d7375cd7b72781ad8a2e8883104e5a2a62d2ad8476c750a01e44
title: Attribute Mappings for Shopper Profile Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_attribute_mappings_for_shopper_profile_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_attribute_mappings_for_shopper_profile_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eff34c18eab0a1ed0e90e7477b1341f8d8da000a77369bedaefb3bb3b6a58a84
description: Attribute mappings define which shopper attributes sync between B2C Commerce and your Salesforce org.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Attribute Mappings for Shopper Profile Sync

Attribute mappings define which shopper attributes sync between B2C Commerce and your Salesforce org.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Twelve default mappings are always active, including first name, last name, email address, and phone numbers. You can't edit or remove these default mappings.

After the default mappings, add up to 20 custom mappings for additional standard or custom shopper attributes.

To add a custom attribute mapping, go to the Attribute Mappings section while auto-sync is turned off. Select the B2C Commerce shopper attribute and the corresponding Salesforce person account field that you want to map. If you don't see the person account field that you want, make sure that you've created it in the connected Salesforce org.

Shopper Profile Sync supports these B2C Commerce attribute types:

- Boolean
- Double
- Integer
- Date
- Date/Time
- Enum of Integer
- Enum of String
- Text (includes String and Email attributes)

Shopper Profile Sync supports these Salesforce person account field types:

- Boolean
- Double
- Integer
- Long
- Text
- Phone
- Date
- Date/Time
- Time
- Email
- URL
- Currency
- Percent
- Picklist

To map a Salesforce picklist field, select a B2C Commerce attribute of type Enum of Integer or Enum of String. Make sure that the attribute's values match the values defined for the picklist field in your Salesforce org.

![Attribute Mappings section showing custom attribute mapping configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_shopper_sync_attribute_mapping.png)

Configure your custom mappings before turning on auto-sync. If you update mappings while auto-sync is turned on, changes take effect at the next scheduled sync. However, limit mapping updates to avoid time-intensive re-syncs of existing shopper data.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important Whenever you update attribute mappings, propagate those changes across both production and non-production environments to keep them in sync.

## Mandatory Shopper Profile Sync Attributes

This table lists the mandatory fields that sync between B2C Commerce and a connected Salesforce org.

By default, B2C Commerce sends 12 attribute mappings to the Salesforce org. These mappings are always active, and you can't edit or remove them. After the connected Salesforce org creates or updates these profiles, the org returns specific Salesforce identifiers to B2C Commerce.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:23.076923076923077%">
          <col style="width:23.076923076923077%">
          <col style="width:23.076923076923077%">
          <col style="width:30.76923076923077%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43976e169">Direction</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43976e172">B2C Commerce Shopper Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43976e175">Salesforce Org Field (Person Account or Contact)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43976e178">Description &amp; Mandatory Status</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Direction" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e169 "><strong>B2C Commerce to Salesforce Org</strong></td>

            <td data-label="B2C Commerce Shopper Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e172 ">lastName</td>

            <td data-label="Salesforce Org Field (Person Account or Contact)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e175 ">LastName</td>

            <td data-label="Description &amp; Mandatory Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e178 "><strong>Strictly Mandatory.</strong> Required for person account creation in Salesforce.</td>

          </tr>
          <tr class="">
            <td data-label="Direction" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e169 "><strong>B2C Commerce to Salesforce Org</strong></td>

            <td data-label="B2C Commerce Shopper Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e172 ">customerId</td>

            <td data-label="Salesforce Org Field (Person Account or Contact)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e175 ">CommerceCustomerReference</td>

            <td data-label="Description &amp; Mandatory Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e178 "><strong>Required Sync Reference.</strong> Stable B2C Commerce customer identity used for strict
              system deduplication.</td>

          </tr>
          <tr class="">
            <td data-label="Direction" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e169 "><strong>B2C Commerce to Salesforce Org</strong></td>

            <td data-label="B2C Commerce Shopper Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e172 ">organizationId</td>

            <td data-label="Salesforce Org Field (Person Account or Contact)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e175 ">CommerceOrganizationReference</td>

            <td data-label="Description &amp; Mandatory Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e178 "><strong>Required Sync Reference.</strong> Identifies the specific B2C Commerce realm and
              instance the shopper originated from.</td>

          </tr>
          <tr class="">
            <td data-label="Direction" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e169 "><strong>B2C Commerce to Salesforce Org</strong></td>

            <td data-label="B2C Commerce Shopper Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e172 ">customerListId</td>

            <td data-label="Salesforce Org Field (Person Account or Contact)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e175 ">CommerceGroupReference</td>

            <td data-label="Description &amp; Mandatory Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e178 "><strong>Required Sync Reference.</strong> Identifies the B2C Commerce customer list to preserve
              lineage.</td>

          </tr>
          <tr class="">
            <td data-label="Direction" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e169 "><strong>B2C Commerce to Salesforce Org</strong></td>

            <td data-label="B2C Commerce Shopper Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e172 ">firstName</td>

            <td data-label="Salesforce Org Field (Person Account or Contact)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e175 ">FirstName</td>

            <td data-label="Description &amp; Mandatory Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e178 ">Auto-mapped system attribute.</td>

          </tr>
          <tr class="">
            <td data-label="Direction" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e169 "><strong>B2C Commerce to Salesforce Org</strong></td>

            <td data-label="B2C Commerce Shopper Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e172 ">customerNo</td>

            <td data-label="Salesforce Org Field (Person Account or Contact)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e175 ">AccountNumber</td>

            <td data-label="Description &amp; Mandatory Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e178 ">Auto-mapped system attribute.</td>

          </tr>
          <tr class="">
            <td data-label="Direction" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e169 "><strong>B2C Commerce to Salesforce Org</strong></td>

            <td data-label="B2C Commerce Shopper Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e172 ">email</td>

            <td data-label="Salesforce Org Field (Person Account or Contact)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e175 ">PersonEmail (or Email)</td>

            <td data-label="Description &amp; Mandatory Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e178 ">Auto-mapped system attribute.</td>

          </tr>
          <tr class="">
            <td data-label="Direction" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e169 "><strong>B2C Commerce to Salesforce Org</strong></td>

            <td data-label="B2C Commerce Shopper Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e172 ">phoneMobile</td>

            <td data-label="Salesforce Org Field (Person Account or Contact)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e175 ">MobilePhone</td>

            <td data-label="Description &amp; Mandatory Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e178 ">Auto-mapped system attribute.</td>

          </tr>
          <tr class="">
            <td data-label="Direction" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e169 "><strong>B2C Commerce to Salesforce Org</strong></td>

            <td data-label="B2C Commerce Shopper Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e172 ">phoneHome</td>

            <td data-label="Salesforce Org Field (Person Account or Contact)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e175 ">HomePhone</td>

            <td data-label="Description &amp; Mandatory Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e178 ">Auto-mapped system attribute.</td>

          </tr>
          <tr class="">
            <td data-label="Direction" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e169 "><strong>B2C Commerce to Salesforce Org</strong></td>

            <td data-label="B2C Commerce Shopper Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e172 ">phoneBusiness</td>

            <td data-label="Salesforce Org Field (Person Account or Contact)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e175 ">OtherPhone</td>

            <td data-label="Description &amp; Mandatory Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e178 ">Auto-mapped system attribute.</td>

          </tr>
          <tr class="">
            <td data-label="Direction" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e169 "><strong>Salesforce Org to B2C Commerce</strong></td>

            <td data-label="B2C Commerce Shopper Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e172 ">(Saved to accountId)</td>

            <td data-label="Salesforce Org Field (Person Account or Contact)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e175 ">AccountId</td>

            <td data-label="Description &amp; Mandatory Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e178 ">
              <p><strong>Returned by Salesforce org.</strong> Persisted in the CustomerUnifiedProfile table in B2C Commerce to establish the unified identity.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> In the June release, the accountId field on the CustomerUnifiedProfile table isn't populated for existing Person Accounts. For integration use cases, use the Contact ID.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Direction" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e169 "><strong>Salesforce Org to B2C Commerce</strong></td>

            <td data-label="B2C Commerce Shopper Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e172 ">(Saved to contactId)</td>

            <td data-label="Salesforce Org Field (Person Account or Contact)" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e175 ">ContactId</td>

            <td data-label="Description &amp; Mandatory Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d43976e178 "><strong>Returned by Salesforce org.</strong> Embedded into the Shopper Login and API Access
              Service (SLAS) JSON Web Token (JWT) to securely enable downstream agentic interactions.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note To save a custom attribute mapping and run the sync, map every attribute that the Salesforce person account schema defines as required in the B2C Commerce UI. If you leave a required attribute unmapped or without a default value, enablement validation blocks the sync from starting.

#### See Also

- [Configure Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_shopper_profile_sync.htm&release=264.0.0&type=5 "Use Shopper Profile Sync to synchronize registered shoppers between B2C Commerce and your Salesforce org as person accounts.")
- [Grant Admin Access to Shopper Profile Sync Fields](https://help.salesforce.com/s/articleView?id=cc.b2c_grant_admin_access_to_shopper_profile_sync_fields.htm&release=264.0.0&type=5 "B2C Commerce Shopper Profile Sync writes to several system-controlled fields on person account and contact records. These fields aren't editable by administrators under normal conditions. To support migration, you can grant a temporary permission that lets an admin modify them.")