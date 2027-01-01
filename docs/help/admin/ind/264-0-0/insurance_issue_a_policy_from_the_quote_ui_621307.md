---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa3d6aa2187e22c172afd27321223e48cb61d3b28714ccbee114e22fc53eca0c
title: Issue a Policy from the Quote UI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_issue_a_policy_from_the_quote_ui_621307.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_issue_a_policy_from_the_quote_ui_621307.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66522ba238fc38f69553a97b4cd4cb3f7b16fe97de3e66bef648f3d43da7c06f
description: You can issue a policy directly from a quote using the Issue Policy button.
products:
  - Insurance
release: "264"
---
# Issue a Policy from the Quote UI

You can issue a policy directly from a quote using the **Issue Policy** button.

1. Click the **Issue Policy** button on the **Actions** panel.
2. A dialog box opens. You can edit the information in the **Asset Name** and **Effective Date** fields as necessary.
    
    - **Asset Name**: The name of the policy that is being created. This field pre-fills with the name of the quote.
    - **Effective Date**: The date the policy goes into effect. This field pre-fills with the Effective Date listed in the quote.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
        
        Note
        
        You can customize these fields by editing the IssuePolicyFields field set on the Policy (Asset) object. See [here](https://help.salesforce.com/articleview?id=fields_editing_field_sets.htm&amp;type=5) for details.
    
    The **Expiration Date** is a formula field that will automatically adjust according to the **Term** set on the quote (when the quote is created) and the **Effective Date** chosen. This field is cannot be manually modified.
3. Click **Create**. The Quote Lightning Web Component UI issues the policy and generates the new Policy (Asset) record.