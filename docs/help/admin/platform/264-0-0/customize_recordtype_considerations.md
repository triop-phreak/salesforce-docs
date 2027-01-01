---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64d4af01eb1f876a8c14c076594d811b8ab13949c0c2537d066a6b21fd2d2604
title: Considerations for Creating and Updating Record Types and Picklists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_recordtype_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_recordtype_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f1aed53921210f394f72037e86197a475bf6a77016520e1b272881f3bfd1fd0
description: Keep these considerations in mind when working with record types and business process picklists.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Considerations for Creating and Updating Record Types and Picklists

Keep these considerations in mind when working with record types and business process picklists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## General

- If each profile is associated with a single record type, users will never be prompted to select a record type when creating records.
- Don’t name your record type Master because the name is reserved.
- Don’t use record types as an access control mechanism. Profile assignment governs create and edit access for an object but doesn’t govern read access. For example, a user assigned to a profile that isn't enabled for a particular record type can't create records with that record type, but can access records associated with that record type. Users with access to an object can read all record type information for that object.
- We strongly recommend against storing sensitive information in the record type description, name, or label. Instead, store sensitive information in a separate object or fields to which you applied appropriate access controls.
- A user can be associated with several record types. For example, a user who creates marketing campaigns for both US and European divisions can have both US and European campaign record types available when creating campaigns.
- When creating and editing record types for accounts, opportunities, cases, contacts, or custom objects, check for criteria-based sharing rules that use existing record types as criteria. A record type change can affect the number of records that the rule shares. For example, let's say you have a record type named Service, and you created a criteria-based sharing rule that shares all Service record types with your service team. If you create another record type named Support, and you want these records shared with your service team, update the sharing rule to include Support record types in the criteria.
- Deleting a record type also deletes the related path.
- Business and person accounts require at least one active record type.
- Deleting campaign member record types updates the Campaign Member Type field on campaign and campaign member records.
- Person accounts are account records to which a special record type has been assigned. These record types are called _person account record types_. Person account record types allow contact fields to be available on the account and allow the account to be used as if it were a contact. A default person account record type named Person Account is automatically created when person accounts are enabled for your org. You can change the name of this record type, and you can create more person account record types.
- From the UI, you can change an account’s record type from a business account to a business account or from a person account to a person account. However, to change an account’s record type from a business account to a person account, or vice versa, you must use the API.
- When overriding a standard action with an Aura component on an object with more than one active record type, the record type selection screen uses Salesforce Classic styling on mobile devices.
- When users convert, clone, or create records, these special considerations apply.
    - When a user converts a lead, the new account, contact, and opportunity records use the default record type for the owner of the new records. The user can choose a different record type during conversion.
    - When a user clones a record, the new record has the record type of the cloned record. If the user’s profile doesn’t have access to the record type of the cloned record, the new record adopts the user’s default record type.
    - When a user creates a case or lead and applies assignment rules, the new record can keep the creator’s default record type or take the record type of the assignee, depending on the case and lead settings specified by the administrator.
- Changing a record type causes Lightning pages to refresh.
- Field accessibility settings for Record Type fields are ignored in Lightning Experience. For example, if you set the Opportunity Record Type field access settings to **Read-Only**, you can't edit that field from a record page in Salesforce Classic, but you can from a record page in Lightning Experience. To get around this issue, use a validation rule to prevent changes to the field in Lightning Experience.
- Before creating a record using Apex, ensure that the object's default record type is active.

## Deactivating Record Types

Consider these guidelines if you’re deactivating a record type.

- Deactivating a record type doesn’t remove it from any user profiles or permission sets.
- Deactivating a record type means that no new records can be created with the record type. However, any records that were previously created with the record type are still associated with it and with its associated page layout.
- To deactivate all record types from an object, remove all record types from all the profiles and deactivate the record types. Then create one new record type and activate it, but don’t add it to any profiles. One record type must exist to enable existing records that used the deactivated record types to display properly.

If you encounter any issues inline editing a record in Lightning Experience after deactivating a record type, edit the Page Layout Assignment so that another layout on the object, such as the default layout, is used for the custom record type. Otherwise, consider reactivating the disabled record type.

## Record Types and Picklists

- Before creating record types, include all the possible record type values in your master list of picklists. The master picklist is a complete list of picklist values that can be used in any record type.
- Changing the default value of the master picklist doesn’t affect the default value of the picklist for a record type.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note An exception applies to the Validation Status field on the Knowledge object. Regardless of the default value set per record type, the default value defined at the field level always takes precedence. As a workaround, manually select a validation status when creating or editing a knowledge article.
- The master picklist is independent of all record types and business processes. If you add a picklist value to the master picklist, you must manually include the new value in the appropriate record types. If you remove a picklist value from the master, it’s no longer available when creating records, but records assigned to that value are unchanged.
- When you create a record type without cloning an existing one, the new record type automatically includes the master picklist values for both standard and custom picklists. You can then customize the picklist values for the record type.
- To retrieve custom picklist values with record types from an org that has source tracking disabled, add the custom picklist fields to the org's package.xml file.

#### See Also

- [Tailor Business Processes to Different Record Types Users](https://help.salesforce.com/s/articleView?id=platform.customize_recordtype.htm&release=264.0.0&type=5 "Record types let you offer different business processes, picklist values, and page layouts to different users. You can create record types to differentiate your regular sales deals from your professional services engagements, offering different picklist values for each. Or you can display different page layouts for your customer support cases versus your billing cases.")
- [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&release=264.0.0&type=5 "Before creating record types, include all of the possible record type values in your master list of picklists. The master picklist is a complete list of picklist values that can be used in any record type.")
- [Limitations for Creating and Updating Record Types and Picklists](https://help.salesforce.com/s/articleView?id=platform.recordtypes_picklists_limitations.htm&release=264.0.0&type=5 "Keep these limitations in mind when working with record types and business process picklists.")