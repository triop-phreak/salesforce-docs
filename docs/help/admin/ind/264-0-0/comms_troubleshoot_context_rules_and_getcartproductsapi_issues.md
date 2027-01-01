---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d21713e98c56cf93d6656dc0ab9497da931e418b02ab7b5d19db45709f11ee6
title: Troubleshoot Context Rules and GetCartProducts API Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_troubleshoot_context_rules_and_getcartproductsapi_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_troubleshoot_context_rules_and_getcartproductsapi_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4369cfc0eb9af52abadbf8c49af4399b466a46c343d289741f3e2adab991a4c2
description: When you use GetCartProducts API along with context rules, you can run into some issues. The table below lists some common issues and their resolutions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Troubleshoot Context Rules and GetCartProducts API Issues

When you use GetCartProducts API along with context rules, you can run into some issues. The table below lists some common issues and their resolutions.

 
| ISSUE | RESOLUTION |
| --- | --- |
| If you’ve inactive rules linked to active RuleAssignments, you can see unexpected behavior when you run the API. | Activate Rules: Make sure that all rules linked to a RuleAssignment are active. |
| You’re unable to deactivate rules. | Delete RuleAssignments: Before you deactivate a rule, delete all RuleAssignments associated with the rule. |