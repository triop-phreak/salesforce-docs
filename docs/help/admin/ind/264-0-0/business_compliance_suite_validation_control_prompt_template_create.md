---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abfbe22fb1839321640210e4b3ee8ec49e4f67dd7e8b297999381c6d5801b070
title: Create a Compliance Check Prompt Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_validation_control_prompt_template_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_validation_control_prompt_template_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f09622a85d1533cb2f6933cbff05a57e0d8ba67d1d7e47d918cb10fbd89927a0
description: Create a Compliance Check prompt template to implement a compliance control and add the prompt template to the rule processor on the Compliance Control Version.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Compliance Check Prompt Template

Create a Compliance Check prompt template to implement a compliance control and add the prompt template to the rule processor on the Compliance Control Version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d13959e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13959e67 ">To use Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13959e67 ">Compliance User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13959e67 ">To use Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13959e67 ">Agent Platform Builder permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13959e67 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13959e67 ">
              <p>Prompt Template Manager permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Execute Prompt Templates
                permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Create a Prompt Template.](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&language=en_US)
    1. Select **Compliance Check** Prompt Template Type.
    2. Configure the prompt template to meet your business needs.
        
        When you create a Compliance Check prompt template, the Control Instructions input is automatically created. Update the compliance control version description with these instructions.
2. Update the Compliance Control Version with the Generative AI Prompt Template Rule Processor.
    
    See: [Add a Rule Processor to the Compliance Control](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_validation_control_rule_processor.htm&language=en_US).
    
    The IT Admin updates the rule processor type to Generative AI Prompt Template and selects the compliance check prompt template.

#### See Also

- [Create a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&language=en_US)
- [Add a Rule Processor to the Compliance Control](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_validation_control_rule_processor.htm&release=264.0.0&type=5 "To determine whether a compliance control is compliant, update the rule processor field with the related rule processor. For example, a Business Rules Engine Expression Set or Apex class.")