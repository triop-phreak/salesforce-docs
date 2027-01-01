---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4c24b3ac5310d572f81bc376c0b4e1a99da47613b53e27ea2afbd3fbcb6aa87
title: Manage Picklist Values in the Status Field of the Claim Line Item Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_manage_picklist_values_in_the_status_field_of_claim_line_item_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_manage_picklist_values_in_the_status_field_of_claim_line_item_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60371215e963ee91370f99c1d8e1a98f9ecff21a5b0dc23777f40f232e4a2ec9
description: Deactivate Status picklist values and set the default value of the Status on the Claim Line Item object.
products:
  - Insurance
release: "264"
---
# Manage Picklist Values in the Status Field of the Claim Line Item Object

Deactivate Status picklist values and set the default value of the Status on the Claim Line Item object.

1. From Setup, in Object Manager, find and select **Claim Line Item**.
2. Click **Fields & Relationships**.
3. Click **Status**.
4. In the **Values** section, deactivate the following values by clicking **Deactivate** and then **OK**:
    
    - **Reopened**
    - **Pending Approval**
    - **Approved**
    - **Pending Payment**
    - **Payment Approved**
5. In the **Values** section, next to the **New** value, click **Edit**.
6. Select the **Default** checkbox.
7. Click **Save**.