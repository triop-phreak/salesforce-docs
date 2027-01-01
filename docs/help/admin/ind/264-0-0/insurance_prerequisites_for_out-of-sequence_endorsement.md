---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8aff0056c6bc41b0215bd7ea1578ce9afadc15c75ea41b64dd525aaadbca218
title: Prerequisites for Out-of-Sequence Endorsement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_prerequisites_for_out-of-sequence_endorsement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_prerequisites_for_out-of-sequence_endorsement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49bb8fb6128c519ca27713431d446535fa27240adb3c42ce2610ade6c636227f
description: Review these prerequisites and considerations to set up and create an out-of-sequence endorsement.
products:
  - Insurance
release: "264"
---
# Prerequisites for Out-of-Sequence Endorsement

Review these prerequisites and considerations to set up and create an out-of-sequence endorsement.

- Enable the field-level security for Reference Policy Number.
- Enable the field-level security for Policy Edit Locked.
- Permission sets must be updated to include access to these custom objects:
    
    - `InsuranceAsyncBulkRequest`
    - `InsuranceAsyncBulkRequestDetail`
        
        Also, enable the field-level security for these objects.
- To support out-of-sequence endorsement for multiple policy terms, the Reference Policy Number must be the same for all versions of a policy across terms. You must populate the Reference Policy Number for all existing policies.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    For new policies, `InsPolicyService:createPolicyVersion` generates the Reference Policy Reference, and `InsPolicyService:createReinstatementPolicy` and `InsPolicyService:createOutOfSequencePolicyVersion` copies it over from version to version. Customers can override the generated number and use their own policy numbering pattern for the Reference Policy Number.