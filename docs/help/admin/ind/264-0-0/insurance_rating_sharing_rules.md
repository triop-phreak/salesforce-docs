---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb269706ae920b0e08fceeb88da74e1449035f21a8a1a68df457bb8c677b91cc
title: Create Sharing Rules for Rating Procedure Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_rating_sharing_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_rating_sharing_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5bc86499a24145f1319b62d5fc71e4fe3cfae9952bb6caf27d5ab9988a2aae7
description: If you use calculation procedures or expression sets in product ratings, ensure that quoting works for partner users who issue quotes using the Broker Portal. Create sharing rules that give partner users read-only access to the objects used by rating procedures.
products:
  - Insurance
release: "264"
---
# Create Sharing Rules for Rating Procedure Components

If you use calculation procedures or expression sets in product ratings, ensure that quoting works for partner users who issue quotes using the Broker Portal. Create sharing rules that give partner users read-only access to the objects used by rating procedures.

For example, set up sharing rules based on record owner or create other types of sharing rules that grant partner users read-only access to:

- Attribute Assignments
- Vlocity Attribute Category
- Vlocity Calculation Matrices
- Vlocity Calculation Procedures
- Decision Matrices
- Expression Sets

1. From Setup (Setup gear icon), in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. In the **Manage sharing settings for** object list, scroll down and select **Attribute Assignment**.
3. In the **Attribute Assignment Sharing Rules** related list, click **New**.
4. Enter the label and rule name. Optionally, enter a description.
5. Select a rule type, which records to share, and users to share records with.
    
    For example, if you select the **Based on record owner** rule type:
    
    - For records to be shared, select records owned by members of the Admin role.
    - For users to share with, select all partner users in public groups.
    
    ![Sharing rule that grants read-only access based on record owner](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/sharing_attribassignment.png)
6. For Access Level, select **Read Only**.
7. Click **Save**.
8. Repeat these steps for **Vlocity Attribute Category**, **Vlocity Calculation Matrix**, **Vlocity Calculation Procedure**, **Decision Matrices**, and **Expression Sets** objects.