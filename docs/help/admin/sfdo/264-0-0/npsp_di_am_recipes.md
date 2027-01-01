---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8aa28e13d1875c230150ac4f7683090cb20502a01e23e5cb9a47e9af3a2d7166
title: Advanced Mapping Recipes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_di_am_recipes.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_di_am_recipes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 240a009bf31e3cd02bb9b1cfdc508fd621cc713658dab9fe4311ea708438baea
description: This article complements the existing documentation to set up Advanced Mapping, and includes instructions for creating Affiliation, Engagement Plan, Relationship, and Soft Credit records for common scenarios during data import.
products:
  - Nonprofit
release: "264"
---
# Advanced Mapping Recipes

This article complements the existing documentation to set up Advanced Mapping, and includes instructions for creating Affiliation, Engagement Plan, Relationship, and Soft Credit records for common scenarios during data import.

- **[Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_di_am_recipes.htm&release=264.0.0&type=5)**  
    This article illustrates some of the great ways community members are using the flexible Advanced Mapping feature to import and create records for affiliation, engagement plan, relationship, and soft credit data.
- **[Affiliation Recipes](https://help.salesforce.com/s/articleView?id=sfdo.npsp_di_am_recipes.htm&release=264.0.0&type=5)**  
    Review how NPSP Data Importer processes Contacts and different types of Accounts before diving into recipes for Affiliations.
- **[Engagement Plan Recipes](https://help.salesforce.com/s/articleView?id=sfdo.npsp_di_am_recipes.htm&release=264.0.0&type=5)**  
    Configure Advanced Mapping to import Engagement Plan Template data and attach it to a Contact.
- **[Relationship Recipes](https://help.salesforce.com/s/articleView?id=sfdo.npsp_di_am_recipes.htm&release=264.0.0&type=5)**  
    Configure Advanced Mapping to import data about how Contacts are related to each other and create Relationship records between two related Contacts.
- **[Soft Credit Recipes](https://help.salesforce.com/s/articleView?id=sfdo.npsp_di_am_recipes.htm&release=264.0.0&type=5)**  
    Configure Advanced Mapping to import soft credit data and create soft credits for Contacts and Accounts.

## Overview

This article illustrates some of the great ways community members are using the flexible Advanced Mapping feature to import and create records for affiliation, engagement plan, relationship, and soft credit data.

This article complements the existing documentation to set up Advanced Mapping. If you're unfamiliar with that process, please read [Customize Advanced Mapping](https://help.salesforce.com/s/articleView?id=sfdo.npsp_use_advanced_mapping.htm&release=264.0.0&type=5 "Customize Advanced Mapping for data import if you want to map data into an object or field that hasn't yet been mapped.") first and reference it as you work through specific recipes below.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Some of the recipes say to use the ![spyglass icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/spyglass_icon.png) in Field Mapping. The spyglass icon allows you to search for any field on the NPSP Data Import object whether or not it's been mapped in another Object Group.

We'll add to this article as we hear about more great ways community members are using the flexible Advanced Mapping feature. Have you created a mapping you think would be helpful to others in the community? Please post in the [SFDO Open Source Contributors](https://trailhead.salesforce.com/trailblazer-community/groups/0f94s000000khjasae?tab=discussion&sort=last_modified_date_desc) group on the Hub and tag the [#Advanced Mapping](https://trailhead.salesforce.com/trailblazer-community/topics/advancedmapping?sort=last_modified_date_desc) topic. We'd love to add your recipe!

## Affiliation Recipes

Review how NPSP Data Importer processes Contacts and different types of Accounts before diving into recipes for Affiliations.

Before diving into recipes for Affiliation records between Contact1 or Contact2 with an Organization Account, it's worth reviewing how NPSP Data Importer processes Contacts and different types of Accounts. When you use a single row of your CSV file to import Contact1, Contact2, Account1, and Account2, NPSP Data Import will:

1. Place Contact1 and Contact2 in the same Household Account.
2. Find or create Account1 as an Organization Account.
3. Create a Primary Affiliation for Contact1 to the Account1 Organization Account.
4. Find or create Account2 as an Organization Account.
5. Create a Primary Affiliation for Contact2 to the Account2 Organization Account.

- **[Add Same Organization Affiliation for Contact1 and Contact2](https://help.salesforce.com/s/articleView?id=sfdo.npsp_di_am_recipes.htm&release=264.0.0&type=5)**  
    If you have two people who live in the same household who are connected to the same family foundation (or even work at the same organization), you may want both Contacts to be connected to the same Organization Account through an Affiliation record.
- **[Set Contact1 as the Primary Contact for the Account1 Organization](https://help.salesforce.com/s/articleView?id=sfdo.npsp_di_am_recipes.htm&release=264.0.0&type=5)**  
    To make sure Contact1 is set as the Primary Contact on Account1's Organization Account record, add a Field Mapping to Account1's Object Group.

### Add Same Organization Affiliation for Contact1 and Contact2

If you have two people who live in the same household who are connected to the same family foundation (or even work at the same organization), you may want both Contacts to be connected to the same Organization Account through an Affiliation record.

If you have two people who live in the same household who are connected to the same family foundation (or even work at the same organization), you may want both Contacts to be connected to the same Organization Account through an Affiliation record.

No additional mapping is necessary to create an Affiliation to the same Organization Account for Contact1 and Contact2! To create this Affiliation record, simply enter the same information for the Organization Account in the Account1 and Account2 information in your CSV.

NPSP Data Importer will find the Organization Account that was found or created when Account1 was processed and create an Affiliation record for Contact2.

### Set Contact1 as the Primary Contact for the Account1 Organization

To make sure Contact1 is set as the Primary Contact on Account1's Organization Account record, add a Field Mapping to Account1's Object Group.

To make sure Contact1 is set as the Primary Contact on Account1's Organization Account record, add a Field Mapping to Account1's Object Group by following these steps:

1. Click **View Field Mappings** for the Account1 Object Group.
2. Click **Create New Field Mapping**:
    
    1. Click![Spyglass icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/spyglass_icon.png) to search for and select Contact1 Imported (npsp\_\_Contact1Imported\_\_c), and map it to Primary Contact (npe01\_\_One2OneContact\_\_c).

## Engagement Plan Recipes

Configure Advanced Mapping to import Engagement Plan Template data and attach it to a Contact.

- **[Attach an Engagement Plan Template to Contact1](https://help.salesforce.com/s/articleView?id=sfdo.npsp_di_am_recipes.htm&release=264.0.0&type=5)**  
    If your org has an Engagement Plan Template to associate with a Contact, configure Advanced Mapping to import this data and create an Engagement Plan Template attachment on the Contact record.

### Attach an Engagement Plan Template to Contact1

If your org has an Engagement Plan Template to associate with a Contact, configure Advanced Mapping to import this data and create an Engagement Plan Template attachment on the Contact record.

To link an Engagement Plan Template to Contact1, follow the steps below. Because **Engagement Plan Template** is a lookup field, you'll need to include the 15 or 18 digit Salesforce ID for the Engagement Plan template in your import file.

1. Prepare Salesforce for the Engagement Plan 1 Object Group, and create these fields on the NPSP Data Import object:
    
    1. **Engagement Plan 1 Imported** (lookup)
    2. **Engagement Plan 1 Import Status** (text)
2. Add at least one additional field to map on the NPSP Data Import object, such as:
    
    1. **Engagement Plan 1 Template** (lookup)
3. In NPSP Settings, create a new Object Group for Engagement Plan 1 with the following information:
    
    1. **Group Name**: Engagement Plan 1
    2. **Object Name**: Engagement Plan
    3. **Is Child/Parent**: Child
    4. **Of This Mapping Group**: Contact 1
    5. **Through This Field**: Contact
    6. **Link to Field**: Engagement Plan 1 Imported
    7. **Import Status**: Engagement Plan 1 Import Status
4. Add Field Mappings for the Engagement Plan 1 Object Group:
    
    1. Select Engagement Plan 1 Template (Engagement\_Plan\_1\_Template \_\_c), and map it to Engagement Plan Template (npsp\_\_Engagement\_Plan\_Template\_\_c).

## Relationship Recipes

Configure Advanced Mapping to import data about how Contacts are related to each other and create Relationship records between two related Contacts.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_important.png)

Important By default, the NPSP Data Importer links Contact1 and Contact2 together by putting them in the same Household Account.

- **[Add a Relationship Between Contact1 and Contact2](https://help.salesforce.com/s/articleView?id=sfdo.npsp_di_am_recipes.htm&release=264.0.0&type=5)**  
    If your org has data about how Contacts are related to each other, for example, as coworkers, siblings, or other relationship types, configure Advanced Mapping to import this data and create Relationship records between two related Contacts.

### Add a Relationship Between Contact1 and Contact2

If your org has data about how Contacts are related to each other, for example, as coworkers, siblings, or other relationship types, configure Advanced Mapping to import this data and create Relationship records between two related Contacts.

1. Create fields on the NPSP Data Import object:
    
    1. **Relationship 1 Imported** (lookup to Relationship)
    2. **Relationship 1 Import Status** (text (255))
    3. **Relationship 1 Type** (text (255))
2. In NPSP Settings, create a new Object Group for Relationship 1 with the following information:
    
    1. **Group Name**: Relationship 1
    2. **Object Name**: Relationship (npe4\_\_Relationship\_\_c)
    3. **Is Child/Parent**: Child
    4. **Of This Mapping Group**: Contact 1
    5. **Through This Field**: Contact (npe4\_\_Contact\_\_c)
    6. **Link to Field**: Relationship 1 Imported (Relationship\_1\_Imported\_\_c)
    7. **Import Status**: Relationship 1 Import Status (Relationship\_1\_Import\_Status\_\_c)
3. Add Field Mappings for the Relationship 1 Object Group:
    
    1. Click **View Field Mappings** for the Relationship 1 Object Group.
    2. Click **Create New Field Mapping**.
    3. Click ![Spyglass icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/spyglass_icon.png) next to the **Source (NPSP Data Import Object)** field. Enter and select Contact2 Imported (npsp\_\_Contact2Imported\_\_c).
    4. Click ![Spyglass icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/spyglass_icon.png) next to the **Target (Relationship 1 Object)** field. Enter and select Related Contact (npe4\_\_RelatedContact\_\_c).
    5. Save your changes.
    6. Repeat these steps to map the **Relationship 1 Type (Relationship\_1\_Type\_\_c)** field to the **Type (npe4\_\_Type\_\_c)** field.

## Soft Credit Recipes

Configure Advanced Mapping to import soft credit data and create soft credits for Contacts and Accounts.

- **[Add an Account Soft Credit for Account 2](https://help.salesforce.com/s/articleView?id=sfdo.npsp_di_am_recipes.htm&release=264.0.0&type=5)**  
    If your org has soft credit data for an account, configure Advanced Mapping to import this data and create a Soft Credit record for the account.
- **[Add a Partial Soft Credit for Contact1](https://help.salesforce.com/s/articleView?id=sfdo.npsp_di_am_recipes.htm&release=264.0.0&type=5)**  
    If your org has soft credit data for a Contact, configure Advanced Mapping to import this data and create a Soft Credit record for the Contact.

### Add an Account Soft Credit for Account 2

If your org has soft credit data for an account, configure Advanced Mapping to import this data and create a Soft Credit record for the account.

To add an Account Soft Credit for Account2, follow the steps below. During the import, you'll map a text field for Role on the NPSP Data Import object to a picklist field on the target Account Soft Credit object. Make sure the text you enter in your import file exactly matches one of the active values in your Account Soft Credit Role picklist.

1. Prepare Salesforce for the Account2 Soft Credit Object Group, and create these fields on the NPSP Data Import object:
    
    1. **Account2 Soft Credit Imported** (lookup)
    2. **Account2 Soft Credit Import Status** (text)
2. Add at least one additional field to map on the NPSP Data Import object, such as:
    
    1. **Account2 Soft Credit Amount** (currency)
    2. **Account2 Soft Credit Role** (text)
3. In NPSP Settings, create a new Object Group for Account2 Soft Credit with the following information:
    
    1. **Group Name**: Account2 Soft Credit
    2. **Object Name**: Account Soft Credit
    3. **Is Child/Parent**: Child
    4. **Of This Mapping Group**: Account 2
    5. **Through This Field**: Account
    6. **Link to Field**: Account2 Soft Credit Imported
    7. **Import Status**: Account2 Soft Credit Import Status
4. Add Field Mappings for the Account2 Soft Credit Object Group:
    
    1. Select Account2 Soft Credit Amount (Account2\_Soft\_Credit\_Amount \_\_c), and map it to Amount (npsp\_\_Amount\_\_c).
    2. Select Account2 Soft Credit Role (Account2\_Soft\_Credit\_Role \_\_c), and map it to Role (npsp\_\_Role\_\_c).
    3. Click the ![Spyglass icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/spyglass_icon.png) to search for and select Donation Imported (npsp\_\_DonationImported\_\_c), and map it to Opportunity (npsp\_\_Opportunity\_\_c).

### Add a Partial Soft Credit for Contact1

If your org has soft credit data for a Contact, configure Advanced Mapping to import this data and create a Soft Credit record for the Contact.

To add a Partial Soft Credit for Contact1, follow the steps below. During the import, you'll map a text field for Role on the NPSP Data Import object to a picklist field on the target Partial Soft Credit object. Make sure the text you enter in your import file exactly matches one of the active values in your Partial Soft Credit Role picklist.

1. Prepare Salesforce for the Partial Soft Credit 1 Object Group, and create these fields on the NPSP Data Import object:
    
    1. **Partial Soft Credit 1 Imported** (lookup)
    2. **Partial Soft Credit 1 Import Status** (text)
2. Add at least one additional field to map on the NPSP Data Import object, such as:
    
    1. **Partial Soft Credit 1 Amount** (currency)
    2. **Partial Soft Credit 1 Role** (text)
3. In NPSP Settings, create a new Object Group for Partial Soft Credit 1 with the following information:
    
    1. **Group Name**: Partial Soft Credit 1
    2. **Object Name**: Partial Soft Credit
    3. **Is Child/Parent**: Child
    4. **Of This Mapping Group**: Contact 1
    5. **Through This Field**: Contact
    6. **Link to Field**: Partial Soft Credit 1 Imported
    7. **Import Status**: Partial Soft Credit 1 Import Status
4. Add Field Mappings for the Partial Soft Credit 1 Object Group:
    
    1. Select Partial Soft Credit 1 Amount (Partial\_Soft\_Credit\_1 \_Amount \_\_c), and map it to Amount (npsp\_\_Amount\_\_c).
    2. Select Partial Soft Credit 1 Role (Partial\_Soft\_Credit\_1\_Role \_\_c), and map it to Role (npsp\_\_Role\_Name\_\_c).
    3. Click the ![Spyglass icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/spyglass_icon.png) to search for and select Contact1 Imported (npsp\_\_Contact1Imported\_\_c), and map it to Contact (npsp\_\_Contact\_\_c).
    4. Click the ![Spyglass icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/spyglass_icon.png) to search for and select Donation Imported (npsp\_\_DonationImported\_\_c), and map it to Opportunity (npsp\_\_Opportunity\_\_c).