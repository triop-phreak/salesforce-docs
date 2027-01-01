---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef0e51a4b0773b63c073483723b01e2398badeb6939866349dbe35f5fa9d075c
title: Considerations for Dealer Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_dealer_search_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_dealer_search_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa9d5c7f6bc3ac2f046ba88d1705827727d489cf7f645483ab39229f3cb613e1
description: Keep the following considerations in mind while setting up and using dealer search in Automotive Cloud.
products:
  - Automotive
release: "264"
---
# Considerations for Dealer Search

Keep the following considerations in mind while setting up and using dealer search in Automotive Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Permissions and Access

- Assign the following permission set licenses to users with the System Administrator or Analytics Cloud Integration User user profiles.
    - Automotive Foundation User
    - Criteria-Based Search and Filter
    - Data Pipelines Base User
- Assign the Automotive Foundation User and Criteria-Based Search and Filter permission sets to users who perform dealer search. Make sure you enable the Use Criteria-Based Search and Filter system permission if you’re cloning the Criteria-Based Search and Filter permission set.
- Assign field-level security for the fields of the Dealer Vehicle Definition Searchable Field object for the profiles used.

## Object and Record Deletion

- If you consider a vehicle definition for dealer search, make sure you don’t delete the following records for that vehicle definition. The Data Processing Engine definition can’t create records in the Dealer Vehicle Definition Searchable Field object if the source records are missing for the following objects.
    - Account
    - Asset
    - Business Profile
    - Work Type Group Member
    - Service Resource
    - Service Territory
    - Service Territory Member
    - Service Territory Work Type
    - Product
    - Seller Product
    - Business Brand
    - Vehicle Definition
    - Work Type
    - Work Type Group
- Similarly if you consider a product for dealer search, make sure you don’t delete the following records for that product. The Data Processing Engine definition can’t create records in the Dealer Product Searchable Field object if the source records are missing for the following objects.
    - Account
    - Business Brand
    - Business Profile
    - Service Territory
    - Product
    - Seller Product
    - Vehicle Definition

## General Considerations

- - The Seller Product must have active records.
    - The Street, City, Country, and Pincode fields in the service territory address must be populated.
    - The search works on the find clause of SoSL capabilities. When you select search criteria fields, make sure you select text-indexed fields that can yield only up to 4000 records when used in a combination.