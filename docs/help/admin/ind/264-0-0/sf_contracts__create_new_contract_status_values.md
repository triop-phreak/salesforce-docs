---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd67dd23db81744f1c94a204424077d4c09f50b285f3206c670fb31ccb581c19
title: Create New Contract Status Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts__create_new_contract_status_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts__create_new_contract_status_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 939cfa763df860bd32796b3d1e9e7b6513a45e5a806e9aa0971ac37f0b4ce9cb
description: You can create new contract status values from Setup and reorder the sequence of the contract statuses
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create New Contract Status Values

You can create new contract status values from Setup and reorder the sequence of the contract statuses

1. From **Setup**, click **Object Manager**.
2. Type Contract in the **Quick Find** box.
3. Click **Contract** and then click **Fields & Relationships**.
4. Click **Status** and scroll to the Contract Status Picklist Values section.
5. Add a new status value:
    1. Click **New**.
    2. Enter the **Label** and **API Name**.
    3. Select a default status category from the list.
    4. Select the record type name that you want to associate the new status value with.
    5. Save the changes.
6. Reorder the picklist value:
    1. Click **Reorder**.
    2. Use the arrow keys to reorder the picklist values.
    3. Save your changes.
7. Verify Record Type Reflects the New Status Value:
    1. From **Setup**, click **Object Manager**.
    2. Type Contract in the **Quick Find** box.
    3. Click **Contract** and then click **Record Types**.
        
        Contract Lifecycle Management is the default contract record type.
    4. Select the record type to which you added the contract status value.
    5. Click **Edit**, next to the **Status** field.
    6. Verify the new contract status value is listed in the Selected Values list.
    7. Click **Cancel** to close the window.