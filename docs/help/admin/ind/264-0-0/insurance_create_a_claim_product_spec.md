---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39a11fe123091d685c04c95a66ac6e436b38b8c9562b9e154a930072ce215e4e
title: Create a Claim Product Spec
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_a_claim_product_spec.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_claim_product_spec.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a29349036e9b6be04a2d5250001be5cf76129d25f2bf893f90a0454d2c9339b8
description: A claim product spec describes the people and property that are involved in a claim. It also includes the rules that are used to automate aspects of claim processing
products:
  - Insurance
release: "264"
---
# Create a Claim Product Spec

A claim product spec describes the people and property that are involved in a claim. It also includes the rules that are used to automate aspects of claim processing

1. On the Products list page, click **New**.
2. On the New Product page, choose **Claim Product**, then click **Next**.
3. Fill out the details, then click **Save**.
4. Add attributes to the claim product spec if needed.
5. Add claim injury specs to the **Involved Injuries** tab.
    
    After you add these, they appear as **Product Child Items** on the **Related** tab.
6. Add claim property spec(s) to the **Involved Property** tab.
    
    After you add these, they appear as **Product Child Items** on the **Related** tab.
7. Add **Underwriting Rules** to the **Rules** tab based on your business needs.
    
    To learn more, see [Create Claim Product Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_create_claim_product_rules_617684.htm&release=264.0.0&type=5 "Rules on a claim product let you automate parts of creating a claim at runtime. For example, you can create rules that open claim coverages and set loss and expense reserves, or in some cases automatically pay and close the claim.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    Even if you see them, do not enter anything into the following tabs when you're creating a claim product spec:
    
    - Rating Facts
    - Taxes & Fees
    - Insured Parties
    - Insured Items
    - Simulate