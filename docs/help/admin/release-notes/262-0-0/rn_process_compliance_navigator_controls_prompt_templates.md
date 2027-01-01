---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7534da63ecb7088ab1cb565e5efcb6087f530c96308199df2b1bc6671e3d2a55
title: Automate Compliance Controls with Prompt Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_process_compliance_navigator_controls_prompt_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_process_compliance_navigator_controls_prompt_templates.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 949cab6a6f3e9ed215c56a6d38059fae15c894dcba76a725a95126515685616d
description: Empower your compliance strategy by using Prompt Builder to create automated compliance controls by using natural language. Ground prompts in real-time org data to ensure every AI response aligns with specific regulatory requirements. The Einstein Trust Layer automatically masks sensitive information before it reaches the LLM, so you maintain strict data integrity throughout the process. For example, to identify compliance risks without manual review, scan unstructured text such as emails and marketing materials. The system flags potential violations within the existing workflow and logs all compliance events for audit purposes.
products:
  - Cross Cloud
release: "262"
---
# Automate Compliance Controls with Prompt Templates

Empower your compliance strategy by using Prompt Builder to create automated compliance controls by using natural language. Ground prompts in real-time org data to ensure every AI response aligns with specific regulatory requirements. The Einstein Trust Layer automatically masks sensitive information before it reaches the LLM, so you maintain strict data integrity throughout the process. For example, to identify compliance risks without manual review, scan unstructured text such as emails and marketing materials. The system flags potential violations within the existing workflow and logs all compliance events for audit purposes.

**Where:** This change applies to Lightning Experience in Developer, Enterprise, and Unlimited editions with Process Compliance Navigator.

**Who:** Prompt Templates for Process Compliance Navigator are available to Salesforce users with Compliance Admin permission, Prompt Template Manager or Prompt Template User permission, Rules Engine Runtime permission, Decision Explainer Service Access permission, and Context Service Admin or Context Service Runtime permission.

**How:** Create a Compliance Check Prompt Template Type and configure it to meet your business needs. Then edit Rule Processor on Compliance Control Version and select the prompt template.

#### See Also

- [_Salesforce Help_: Validation Controls with Prompt Templates](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_validation_control_prompt_template_overview.htm&type=5&language=en_US)