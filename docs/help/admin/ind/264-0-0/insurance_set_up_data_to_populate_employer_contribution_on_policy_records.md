---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 990e505e4d3f348f9c8dd8eefd9d90afa55bb91980a868ed481d2f4da105b5bc
title: Configure Data to Populate Employer Contribution in Policy Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_data_to_populate_employer_contribution_on_policy_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_data_to_populate_employer_contribution_on_policy_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4db39fcde7f649c5d46a5c5b1df7afafbc46f4181860e3fb8de94c7db6c33d7d
description: Store employer contribution percentages and amounts in the policies created by the enrollment process.
products:
  - Insurance
release: "264"
---
# Configure Data to Populate Employer Contribution in Policy Records

Store employer contribution percentages and amounts in the policies created by the enrollment process.

1. Create group class records for a given Account using the entity layouts.
2. Create group class contribution records for the group classes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note When multiple group class contribution records are created, the enrollment floe uses the record updated most recently to calculate premiums.
3. In the Contract Group Plan Group Class object, link each Group Class Contribution either to a Contract Group Plan, Product, or Group Benefits Product Category .
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note If you provide all three values, the Contract Group Plan is used for calculating the employer contribution amount. If you provide Product and Group Benefits Product Category values, but not Contract Group Plan, then Product is considered for calculation.

- **[Learn About Group Classes and Group Class Contributions](https://help.salesforce.com/s/articleView?id=ind.insurance_get_to_know_about_group_class_and_group_class_contribution_records.htm&release=264.0.0&type=5)**  
    Group classes are groups of members who all receive similar benefits. Examples of group classes include Executives, Managers, and Directors. Group class contributions have details about the benefits provided by the employer for a group class.
- **[Fetch Group Class Contribution Records for Premium Calculation](https://help.salesforce.com/s/articleView?id=ind.insurance_fetch_group_class_contribution_record_for_premium_calculation.htm&release=264.0.0&type=5)**  
    During enrollment, fetch all the valid group class contribution records for the group class associated with each member.