---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5661164e17d89bda18d789bad7d1c64d06842f11548baa5a6f8f890d2d84ca62
title: Limitations for Creating and Updating Record Types and Picklists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/recordtypes_picklists_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.recordtypes_picklists_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 337b83675a46a7736e8523cbd08cdae58404fab56ca3853f938763279ab6f0a1
description: Keep these limitations in mind when working with record types and business process picklists.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Limitations for Creating and Updating Record Types and Picklists

Keep these limitations in mind when working with record types and business process picklists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- These special picklist fields aren’t available for record types because they’re used exclusively for sales processes, lead processes, support processes, and solution processes.
    - Stage field on Opportunity
    - Status field on Case and Solution
    - Lead StatusYou can use these fields to provide different picklist values for different record types by assigning a different process to each record type.
- These campaign member picklists aren’t available for these record types.
    - Status
    - Salutation
    - Lead Source
- If the object is referenced in Apex, you can’t edit or delete a record type for the object.
- If a record type is in use by an email routing address for Email-to-Case or On-Demand Email-to-Case, you can’t deactivate the record type.
- Record types can only be assigned to campaign members using the Campaign Member Type field on new or existing campaigns. To assign record types to campaign members, add the Campaign Member Type field to the campaign page layout. You must have the Marketing User user permission to change the campaign member type. You can also add a read-only Campaign Member Type field to the campaign members page layout.
- We recommend creating no more than 200 record types. Orgs can have difficulty managing their record types if they exceed 200.
- When the org source tracking permission is enabled and you try retrieving information about a specific custom field associated with a record type, you retrieve information for all the fields associated with that record type. However, when the org source tracking permission is disabled, you retrieve information only for the standard fields associated with the record type and the field mentioned in the package.xml file.

#### See Also

- [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&release=264.0.0&type=5 "Before creating record types, include all of the possible record type values in your master list of picklists. The master picklist is a complete list of picklist values that can be used in any record type.")
- [Considerations for Creating and Updating Record Types and Picklists](https://help.salesforce.com/s/articleView?id=platform.customize_recordtype_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with record types and business process picklists.")