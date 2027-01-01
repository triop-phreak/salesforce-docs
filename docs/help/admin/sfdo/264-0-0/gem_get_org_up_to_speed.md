---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3053802c400f086e8e156aa8570d678dfcffaf7eb7335ba87a03b0b326f3330a
title: Get Your Org Up to Speed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gem_get_org_up_to_speed.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gem_get_org_up_to_speed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 502b80c04ebd4572e60b14c41c5e5b60281daddbe5b9867f3410f2c0e1d50465
description: Apply certain changes manually to update your org.
products:
  - Nonprofit
release: "264"
---
# Get Your Org Up to Speed

Apply certain changes manually to update your org.

GEM is updated frequently but certain types of configuration can’t be updated in existing orgs. If your version of GEM predates the release of these features and you want to use them, apply these changes manually.

    
| Category | Configuration | Version | Sandbox Release Date | Production Release Date |
| --- | --- | --- | --- | --- |
| Data Import | [Update the GEM Data Import Layout](https://help.salesforce.com/s/articleView?id=sfdo.gem_get_org_up_to_speed.htm&release=264.0.0&type=5 "Add new fields from GAU Allocations and Opportunity Contact Roles to the GEM Gift Layout") | GEM 1.9 | Oct 16, 2019 | Oct 22, 2019 |

- **[Update the GEM Data Import Layout](https://help.salesforce.com/s/articleView?id=sfdo.gem_get_org_up_to_speed.htm&release=264.0.0&type=5)**  
    Add new fields from GAU Allocations and Opportunity Contact Roles to the GEM Gift Layout

## Update the GEM Data Import Layout

Add new fields from GAU Allocations and Opportunity Contact Roles to the GEM Gift Layout

If you enable Advanced Mapping for Gift Entry, several new fields for GAU Allocations and Opportunity Contact Roles (aka Soft Credits) are available out of the box. To ensure these additional fields are available in these tools, add them to the GEM Gift Layout on the NPSP Data Import object.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-gift_entry_manager-264-0-0-production-enus/2ebe3e30-9ec4-4a73-8808-325405373f8d/resources-product/images/setup.png), then click **Setup**.
2. Click the **Object Manager** tab.
3. Click NPSP Data Import.
4. Click **Page Layouts**, then click **NPSP Data Import Layout**.
5. You may want to create new sections on the page layout for:
    
    - GAU Allocation Information
    - Opportunity Contact Role Information
6. Drag these fields to the appropriate sections of the page layout.
    
    - GAU Allocation 1: Amount
    - GAU Allocation 1: GAU
    - GAU Allocation 1: Imported
    - GAU Allocation 1: Import Status
    - GAU Allocation 1: Percent
    - GAU Allocation 2: Amount
    - GAU Allocation 2: GAU
    - GAU Allocation 2: Imported
    - GAU Allocation 2: Import Status
    - GAU Allocation 2: Percent
    - Opportunity Contact Role 1: Imported
    - Opportunity Contact Role 1: Import Status
    - Opportunity Contact Role 1: Role
    - Opportunity Contact Role 2: Imported
    - Opportunity Contact Role 2: Import Status
    - Opportunity Contact Role 2: Role