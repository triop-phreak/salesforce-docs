---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 139adfae3be0cb52c0b71b0214317e8003648f6e3de9a66199398585d77d153d
title: Considerations for Dealer Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_considerations_in_dealer_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_considerations_in_dealer_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 773a945cf9c62736549cd559a5bb06d7f66aa65a98ec45eefc672189055afc27
description: Keep the following considerations in mind while setting up and using dealer search in Manufacturing Cloud.
products:
  - Manufacturing
release: "264"
---
# Considerations for Dealer Search

Keep the following considerations in mind while setting up and using dealer search in Manufacturing Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Permissions and Access

- Assign the following permission set licenses to users with the System Administrator or Analytics Cloud Integration User user profiles.
    - Manufacturing Foundation User
    - Criteria-Based Search and Filter
    - Data Pipelines Base User
- Assign the Manufacturing Foundation User and Criteria-Based Search and Filter permission sets to users who perform dealer search. Make sure you enable the Use Criteria-Based Search and Filter system permission if you’re cloning the Criteria-Based Search and Filter permission set.

## Object and Record Deletion

- If you consider a product for dealer search, make sure you don’t delete the following records for that product. The Data Processing Engine definition can’t create records in the Dealer Product Searchable Field object if the source records are missing for the following objects.
    - Account
    - Business Brand
    - Business Profile
    - Service Territory
    - Product
    - Seller Product

## General Considerations

- The Seller Product must have active records.
- The Street, City, Country, and Pincode fields in the service territory address must be populated.
- The search works on the find clause of SoSL capabilities. When you select search criteria fields, make sure you select text-indexed fields that can yield only up to 4000 records when used in a combination.