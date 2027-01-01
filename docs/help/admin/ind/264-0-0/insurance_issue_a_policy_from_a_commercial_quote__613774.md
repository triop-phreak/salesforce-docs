---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52bb60eca702950ccd8107a12b92821ba010613b8eb1aa217e3c7f90d02284c8
title: Issue a Policy from a Commercial Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_issue_a_policy_from_a_commercial_quote__613774.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_issue_a_policy_from_a_commercial_quote__613774.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d27de127d2a8a84413be95915412f5def5527373ee1784e2670bd7d7f3ccb62
description: You can issue a commercial policy directly from a quote using the Issue Policy button.
products:
  - Insurance
release: "264"
---
# Issue a Policy from a Commercial Quote

You can issue a commercial policy directly from a quote using the Issue Policy button.

1. Click the **Issue Policy** button.
2. A dialog box opens. You can edit the information in the **Policy Number**, **Effective Date** , and **Premium Frequency** fields as necessary.
    
    - **Policy Number**: The number of the policy being created. This field pre-fills with the name of the quote.
    - **Effective Date**: The date the policy goes into effect. This field pre-fills with the effective date set of the quote.
    - **Premium Frequency**: The frequency the premium is due.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    You can customize these fields by editing the IssuePolicy field set on the Insurance Policy object. See [Edit Field Sets](https://help.salesforce.com/articleview?id=fields_editing_field_sets.htm&amp;type=5) for details.
    
    The **Expiration Date** is a formula field that will automatically adjust according to the **Term** set on the quote (when the quote is created) and the **Effective Date** chosen. This field cannot be manually modified.
3. Click **Create**.
    
    The Insurance Quote Commercial LWC issues the policy and generates the new Insurance Policy record.

When you issue a policy with the **Issue Policy** button, you automatically create a **Revenue Schedule** and a **Transaction** that you can view on the Insurance Policy record.