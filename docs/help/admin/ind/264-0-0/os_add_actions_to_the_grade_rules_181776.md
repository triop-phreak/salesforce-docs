---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de68d7cc2467ec2b2f953871402589df4293df905a79a38ab6477551bb8d7560
title: Add Actions to the Grade Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_add_actions_to_the_grade_rules_181776.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_add_actions_to_the_grade_rules_181776.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a40f09c935df26f42f439f627c03d72e1012cd1081fdf36d9bcbc37029452a14
description: To implement results based on grades, you must add Vlocity Actions to the State Rules for grades.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add Actions to the Grade Rules

To implement results based on grades, you must add Vlocity Actions to the State Rules for grades.

1. In the Report Card State Model V1 page, click the **Rules Administration** tab.
2. Click the **Grade Is A** rule.
3. Under Properties, in the **True Action** dropdown list, select **Notify of Grade A**.
    
    You can define a **False Action**, which is triggered when the rule is false. The grade rules don't use this feature.
    
    Some earlier versions only have an **Action** dropdown list, which does the same thing as **True Action**.
4. Assign the corresponding Vlocity Actions to the **True Action** properties of the **Grade Is B**, **Grade Is C**, and **Grade Is D** rules.

[Enable the State Model Version](https://help.salesforce.com/s/articleView?id=ind.os_enable_the_state_model_version_181811.htm&release=264.0.0&type=5 "Enabling the State Model Version disables editing of the State Rules and allows the State Model to run.")