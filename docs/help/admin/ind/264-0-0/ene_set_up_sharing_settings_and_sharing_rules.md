---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc77920748c68ee16386a660b036536c0fe9720168054fe5b50c49f5f31ed28e
title: Set Up Sharing Settings and Sharing Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_set_up_sharing_settings_and_sharing_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_set_up_sharing_settings_and_sharing_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1973074e1191647a666e526c30889f2ef741cdcedc854fb64f626789389c8850
description: Configure the sharing settings for various objects and create sharing rules for decision table file data.
products:
  - Energy and Utilities
release: "264"
---
# Set Up Sharing Settings and Sharing Rules

Configure the sharing settings for various objects and create sharing rules for decision table file data.

1. Configure sharing settings:
    1. From **Setup**, in the **Quick Find** box, enter Sharing Settings, and then select **Sharing Settings**.
    2. In the **Organization-Wide Defaults** section, select **Edit**.
    3. Set the **Default Internal Access** for the following objects to **Public Read Only**:
        
        - Catalog
        - Attribute Definition
        - Attribute Picklist
        - Attribute Category
        - Attribute Category Attribute
        - Product Classification
        - Product Classification Attribute
        - Product Component Group
        - Billing Account
        - Energy Service Agreement
        - Service Point
        - Unit of Measure
        - Decision Matrix
        - Expression Set
    4. Save your changes.
2. Create decision table file data sharing rules:
    1. In the **Sharing Settings** page, find the **Decision Table File data Sharing Rules** section and select **New**.
    2. Enter a label and a rule name.
    3. Update the **Decision Table File data: owned by members of** to include **All internal users**.
    4. Update the **Share with** to include **All internal users**.
    5. Save your changes.