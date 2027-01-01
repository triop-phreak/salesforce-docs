---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66a71f3a2b0a39a95c55c451db1c8cabf432f908175d6dee5653db0a969c4a66
title: Resolve Rule Conflicts in Agentic Commerce Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_acs_resolve_conflicts.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_acs_resolve_conflicts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfd49750be0a06433eaf48ba8929da2fdc45ae0ac5e23fe34002ef47c29100d8
description: In Agentic Commerce Search for B2C Commerce, conflicts occur when two or more merchandising rules match the same query or category with competing actions. Adjust the rule priority to control which rule takes effect when conditions overlap.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Resolve Rule Conflicts in Agentic Commerce Search

In Agentic Commerce Search for B2C Commerce, conflicts occur when two or more merchandising rules match the same query or category with competing actions. Adjust the rule priority to control which rule takes effect when conditions overlap.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Click App Launcher, then select **Merchant Tools** | **Agentic Commerce Search** | **Merchandising Rules**.
    
    Alternatively, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Agentic Commerce Search**.
2. In the Rules dashboard, check the Conflicts count.
3. If the count is greater than 0, then select **Conflicting Rules** to filter the list to rules in conflict.
4. Review the priority values of the competing rules. The rule with the highest priority value takes effect when conditions overlap.
5. Open the rule that you want to change, and update its Priority value.
6. Click **Save Rule**.
7. Return to the Rules dashboard and confirm that the **Conflicts** count decreased.