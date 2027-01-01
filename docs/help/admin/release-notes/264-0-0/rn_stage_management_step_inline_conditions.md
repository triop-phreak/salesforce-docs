---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4470b8293a27863c1efead925d802cb26dc4c99414d0366984393a27203ec8f9
title: Control When a Step Runs with Inline Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_stage_management_step_inline_conditions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_stage_management_step_inline_conditions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3441df23ad14eaf5856fe1905684c34fe1547bbb2c2e0c69adf7f93df1f154a5
description: Define when a step runs by adding conditions directly to the step definition, which makes it easier to configure and scale your stage definitions. If the conditions are met, the step runs. If they aren't met, Stage Management skips the step.
products:
  - Cross Cloud
release: "264"
---
# Control When a Step Runs with Inline Conditions

Define when a step runs by adding conditions directly to the step definition, which makes it easier to configure and scale your stage definitions. If the conditions are met, the step runs. If they aren't met, Stage Management skips the step.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Stage Management.

**How:** In the stage definition, open a step definition. Under Choose how to evaluate this step, select **Use Inline Condition**, and then set the field, operator, and value. To add more conditions, click **Add Condition**.