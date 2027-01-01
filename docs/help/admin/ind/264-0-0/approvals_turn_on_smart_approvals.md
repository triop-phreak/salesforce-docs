---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ef9a91ed98e592e60ce65227cf296a977d833a1491d09463b424ef2c06915da
title: Turn On Smart Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_turn_on_smart_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_turn_on_smart_approvals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbab2bcc28038b9cc14a43223f8808ef013e7ea403be802e4d248748b9295901
description: To skip reviewing previously approved steps in an approval resubmission, turn on Smart Approvals.
products:
  - Revenue Cloud
release: "264"
---
# Turn On Smart Approvals

To skip reviewing previously approved steps in an approval resubmission, turn on Smart Approvals.

1. From Setup, find and select **Flows**.
2. Open the flow that you use for managing approvals.
3. Select an approval step.
4. In the step’s properties tab, select **Use Smart Approval**.
    
    ![Smart Approvals](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/Approvals_smart_approvals_skip_condition.png)
5. To skip specific start conditions from Smart Approvals evaluation, enter each start condition number separated by a comma in the Smart Approval Skip Conditions field.
    
    Condition numbers match the order of conditions in the Requirements to Start Step list, starting at 1. For example, if a step has four start conditions and you enter 2, 4, Smart Approvals skips the second and fourth conditions.
    
    If you enter an invalid value or provide a resource, Smart Approvals doesn't skip the condition.
6. Save your changes.