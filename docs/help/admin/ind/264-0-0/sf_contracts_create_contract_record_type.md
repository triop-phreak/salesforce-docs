---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0570c0d1d9cef4b62924857392c4fcfb0f5814d084aa4e310ef86c907649aabb
title: Create Contract Record Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_contract_record_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_contract_record_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 036cf5fffa3039e50d18838442d0b06945a12c52928b0d439de46d85497f9400
description: A contract record type can have only one contract type object as its parent, but a contract type object can have multiple contract record types as its child.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create Contract Record Type

A contract record type can have only one contract type object as its parent, but a contract type object can have multiple contract record types as its child.

1. From **Setup**, click **Object Manager**. Type Contract in the **Quick Find** box.
2. Click **Contract** and then click **Record Types**.
    
    Contract Lifecycle Management is the default contract record type.
3. Click **New**.
4. Enter these details:
    
    - **Existing Record Type**: Master
    - **Name**: Enter a name for the contract record type.
    - **Active**: Select the Active checkbox.
    - **Make Available**: Select the user profiles that you want to provide the ability to create and clone records of this record type, or assign this record type to an existing record. To make the new record type the default for a profile, select **Make Default**. Users assigned to this record type can still view and edit records associated with record types not available for their profiles.
5. Click **Next**.
6. Select **Contract Layout** in Apply one layout to all profiles.
7. Save your changes.