---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bcbbae4c22d75d59df26de74b8debf21daca4134eda07224fe489befad40ac3
title: Compliance Control Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_validation_control_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_validation_control_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b63ac0dffb96ae12123d089440019f0de2f12502139f8af595231ff264d53da0
description: The IT admin reviews and configures compliance controls.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Compliance Control Configuration

The IT admin reviews and configures compliance controls.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

- **[Review Compliance Controls](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_validation_control_review_controls.htm&release=264.0.0&type=5)**  
    On the Compliance Control record, to determine how to configure the control, review the compliance control version created by the control manager.
- **[Validation Controls with Expression Sets](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_validation_control_expression_set_overview.htm&release=264.0.0&type=5)**  
    Automate compliance controls by using context definitions and business rule logic. Context definitions contain a set of information that's required to run a validation control. Expression sets represent the business logic that enforces compliance requirements.
- **[Validation Controls with Prompt Templates](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_validation_control_prompt_template_overview.htm&release=264.0.0&type=5)**  
    Use Prompt Builder to implement rule-based compliance controls grounded in real-time org data. By defining specific roles, isolating instructions, and using the Einstein Trust Layer for automated data masking, you make sure that every AI response remains secure, predictable, and aligned with your organization’s unique regulatory standards and governance requirements. Use the Compliance Check prompt template type to create, manage, and execute AI prompts that use your real-time Salesforce data to validate compliance.
- **[Validation Controls with Apex Classes](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_validation_control_apex.htm&release=264.0.0&type=5)**  
    Configure validation controls with complex logic by using Apex classes.
- **[Add a Rule Processor to the Compliance Control](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_validation_control_rule_processor.htm&release=264.0.0&type=5)**  
    To determine whether a compliance control is compliant, update the rule processor field with the related rule processor. For example, a Business Rules Engine Expression Set or Apex class.