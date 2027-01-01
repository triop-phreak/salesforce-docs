---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d18a51095a9e582d9d2da00e26cca4e26302dffb456679d17f3b33b0e88ef3e3
title: View a Specific Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_view_a_specific_policy_621289.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_view_a_specific_policy_621289.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c137d6290ddb8485baeee7aa52d7bdbf72f01c12aada942b7ba91fb67cb16d2
description: A policy shows details about coverage, insured items, and insured parties.
products:
  - Insurance
release: "264"
---
# View a Specific Policy

A policy shows details about coverage, insured items, and insured parties.

1. Go to the Policy list view.
2. Click the name of the policy you want to view.
3. To view coverage attributes, click the coverage's bar.
4. To view coverage and insured item details, click the gray carat on the right side of the bar and choose View Details.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    You can also view details about Insured Items or Insured Parties on the **Insured Items LWC** tab.
5. If this policy has insured parties listed as children of insured items (like an auto policy with drivers attached to each car), to view the insured party details click the name of the insured party.
    
    In this case, if the insured party has an asterisk (\*) next to it, it's the primary insured party.

- **[Issue a Policy from the Quote UI](https://help.salesforce.com/s/articleView?id=ind.insurance_issue_a_policy_from_the_quote_ui_621307.htm&release=264.0.0&type=5)**  
    You can issue a policy directly from a quote using the **Issue Policy** button.
- **[Create Policy Versions](https://help.salesforce.com/s/articleView?id=ind.insurance_create_policy_versions_621341.htm&release=264.0.0&type=5)**  
    With policy versioning, all changes to a policy are tracked in different versions of that policy. So you can create a new version of an existing policy, while maintaining the existing policy record as-is.
- **[Compare Policy Versions](https://help.salesforce.com/s/articleView?id=ind.insurance_compare_policy_versions_621380.htm&release=264.0.0&type=5)**  
    See how a policy changed over time by comparing policy versions. Do this from an Insurance Policy or Policy (Asset) record.