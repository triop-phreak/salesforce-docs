---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 903fc730843ff7c2aaa802ee9e4513c25a00ccc9f8b1812f681f4fbecc3373a2
title: Set Up Duplicate Rules in Your Target Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_duplicate_rules_in_your_target_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_duplicate_rules_in_your_target_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 943071091bfde1268bf56b770895eafe660f70f4f894a71651cbe1ed0ea16348
description: Create rules to remove duplicate records on the account, contact, and lead objects in your target (Education Cloud) org.
products:
  - Education
release: "264"
---
# Set Up Duplicate Rules in Your Target Org

Create rules to remove duplicate records on the account, contact, and lead objects in your target (Education Cloud) org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Apply the same rules in your source and target orgs to ensure that all records are migrated correctly.

1. Deactivate the standard duplicate rules for the lead, account, and contact objects in your target (Education Cloud) org:
    1. Log in to your target org with Education Cloud.
    2. From Setup, in the Quick Find box, enter Duplicate Rules, and then select **Duplicate Rules**.
    3. Select **Standard Lead Duplicate Rule**, and then click **Deactivate**.
    4. Similarly, deactivate the standard duplicate rules for Account and Contact.
2. Create duplicate rules for the account, contact, and lead objects in your target org:
    1. Make note of the active duplicate rules for the account, contact, and lead objects in your source org.
    2. Create the same rules in your target (Education Cloud) org and activate them.

SEE ALSO:

- [Duplicate Rules](https://help.salesforce.com/s/articleview?id=sales.duplicate_rules_map_of_reference.htm&type=5)