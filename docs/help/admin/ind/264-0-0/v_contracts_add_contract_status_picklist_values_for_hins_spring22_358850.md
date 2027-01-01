---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66a98e714c51408ce5ba0352e58f4d629f3d34b20477a7ffe042880d75375984
title: Add Contract Status Picklist Values for HINS Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_add_contract_status_picklist_values_for_hins_spring22_358850.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_contract_status_picklist_values_for_hins_spring22_358850.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a16648efa5a69de1a474490fad72aa68ac7b97cebac732d3e963a1270e4730f3
description: You probably have these picklist values already added, but verify the contract status picklist values using this procedure.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Add Contract Status Picklist Values for HINS Spring '22

You probably have these picklist values already added, but verify the contract status picklist values using this procedure.

1. Go to the Contracts tab and open a contract record.
2. From the Setup menu, select **Edit Object**.
3. On the left-hand side, choose **Fields & Relationships**.
4. In the Field Label column, click **Status**.
5. Scroll down to Contract Status Picklist Values, and add the following values.
    
    For each value, select the record types of **Contract** and **Read Only**. The available selections are based on record types assigned to the contract object.
    
    ![Contract status picklist edit view. Select the record types ​Contract​ and ​Read Only​​.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/resources-product/images/contractstatusrecordtypename_1.png)
    
      
    | Label | API Name | Status Category |
    | --- | --- | --- |
    | In Approval Process | In Approval Process | In Approval Process |
    | Activated | Activated | Activated |
    | Draft | Draft | Draft |
    | Awaiting Approval | Awaiting Approval | In Approval Process |
    | Awaiting Signature | Awaiting Signature | In Approval Process |
    | Approved | Approved | Activated |
    | Cancelled | Cancelled | In Approval Process |
    | Expired | Expired | Activated |
    | Negotiating | Negotiating | In Approval Process |
    | Rejected Internally | Rejected Internally | In Approval Process |
    | Signature Declined | Signature Declined | In Approval Process |
    | Signed | Signed | Activated |
    | Terminated | Terminated | Activated |
6. Click **Save**.