---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e26df4106b04f2c40adec76c4c698d14df082036c260292470b027fdb1dbd45
title: Configure Create Contacts Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_create_contacts_invocable_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_create_contacts_invocable_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd39d4cacc74bfd359904af0927269193cd8e6a23f7c9ac6d243316495a9d93e
description: Create matching rules and duplicate rules for the Contact object to avoid fuzzy matching and create contacts for the census members during bulk enrollment and new hire enrollment.
products:
  - Insurance
release: "264"
---
# Configure Create Contacts Invocable Action

Create matching rules and duplicate rules for the Contact object to avoid fuzzy matching and create contacts for the census members during bulk enrollment and new hire enrollment.

1. From Setup, in the Quick Find box, enter Duplicate Rules, and then select **Duplicate Rules**.
2. Click **Standard Contact Duplicate Rule**, and then click **Activate**.
3. Click **Deactivate**.
4. From Setup, in the Quick Find box, enter Matching Rules , and then select **Matching Rules**.
5. Click **New Rule**.
6. For **Object**, select Contact, and then click **Next**.
7. Enter a **Rule name**.
8. For Matching Method, select Exact Match.
9. Save the changes.
10. In the Quick Find box, enter Duplicate Rules, and then select **Duplicate Rules**.
11. Click **New Rule**, and then select Contact.
12. Enter a **Rule Name**, and then select the matching rule that you created for the **Matching Rule** field.
13. Save the changes, and then click **Activate**.
    
    SEE ALSO
    
    [Matching Methods Used in Matching Rules](https://help.salesforce.com/s/articleview?id=sales.matching_rules_matching_methods.htm&type=5)