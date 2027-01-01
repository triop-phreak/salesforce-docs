---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d06ddfa6b32aa74288cfe3142bb053ec4cf2c8b57a2be8dff83708bed471b8bc
title: Issue a Policy from the Quote UI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_issue_a_policy_from_the_quote_ui_612999.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_issue_a_policy_from_the_quote_ui_612999.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f7e0c8d6ec7aea54daf11cdf9affd1e94e23c265ccc3d9c82f1ee4a89853ef1
description: You can issue a policy directly from a quote using the Issue Policy button.
products:
  - Insurance
release: "264"
---
# Issue a Policy from the Quote UI

You can issue a policy directly from a quote using the Issue Policy button.

1. Click the **Issue Policy** button on the **Actions** panel.
2. A dialog box opens. You can edit the information in the **Asset Name** and **Effective Date** fields as necessary.
    
    - **Asset Name**: The name of the policy that is being created. This field pre-fills with the name of the quote.
    - **Effective Date**: The date the policy goes into effect. This field pre-fills with the Effective Date listed in the quote.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    You can customize these fields by editing the IssuePolicyFields field set on the Policy (Asset) object. See [Editing Field Sets](https://help.salesforce.com/articleview?id=fields_editing_field_sets.htm&amp;type=5) for details.
    
    The **Expiration Date** is a formula field that will automatically adjust according to the **Term** set on the quote (when the quote is created) and the **Effective Date** chosen. This field cannot be manually modified.
3. Click **Create**.
    
    The Quote Lightning Web Component UI issues the policy and generates the new Policy (Asset) record.

When you issue a policy with the **Issue Policy** button, you automatically create a **Revenue Schedule** , **Transaction**, **Payment Schedule Entry** and **Transaction Details** that you can view on the Policy (Asset) record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

When you issue a policy from a Multi-Root Quote, you create a parent policy that represents all line items included in the quote. Each line item has its own policy that is tied to the parent policy.