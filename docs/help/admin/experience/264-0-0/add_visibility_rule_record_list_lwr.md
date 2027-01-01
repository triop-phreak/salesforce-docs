---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d76971cdb1e4556d5f592e696e0ac8c3dc1b1efaca8ef9ece4fb1170b197f1b
title: Add Visibility Rule to the Record List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/add_visibility_rule_record_list_lwr.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.add_visibility_rule_record_list_lwr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21346e46c64893162f3ea438b0560e209729ecaa4556ef1f5f1c4f057919b7ee
description: Control when to show or hide a Record List component based on user context or custom logic to deliver a more tailored experience.
products:
  - Experiences
release: "264"
---
# Add Visibility Rule to the Record List

Control when to show or hide a Record List component based on user context or custom logic to deliver a more tailored experience.

1. To add a new visibility rule to the Record List, go to the **Visibility** tab and click **New Visibility Rule**.
2. Click Component state and select either **Show** or **Hide**.
3. In the **When** dropdown, select a condition to filter a visibility rule.
    1. Any condition is met
    2. All conditions are met
    3. The custom logic is met. If you select this option, enter at least two custom logic expressions and specify the visibility rules using these logic expressions:
        
        - **Resource**: Select a user's resource type. The available **User** resource types are `isGuest`, `Record`, or `userID`.
        - **Operator**: Select a condition that applies to the field.
        - **Value**: Enter the value based on the resource you chose.
        - To add more conditions, click **Add Condition** and specify additional criteria.
4. Save your configuration.
    
    ![Add visibility rule for Record List](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/add_visibility_rule.png)