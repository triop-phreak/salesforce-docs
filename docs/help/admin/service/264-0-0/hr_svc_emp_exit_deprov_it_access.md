---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 666c5e3b9e84420ad0d89a13b82cc9cb4aad6a977c7755cb8c09a528c3ba8df2
title: Manage Employee Exit and Deprovision IT Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_emp_exit_deprov_it_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_emp_exit_deprov_it_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d4a4c3c1264d30a88c6aae502c521d23c90641ee6f6132eee6c1ca3ce2dee61
description: Deploy this template to structure the offboarding workflow, ensuring clean IT and access deprovisioning by the HR Service Rep persona.
products:
  - Service Cloud
release: "264"
---
# Manage Employee Exit and Deprovision IT Access

Deploy this template to structure the offboarding workflow, ensuring clean IT and access deprovisioning by the HR Service Rep persona.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Default Section: Subject, Case Origin.
- Employee Offboarding Attributes: Employee, Immediate Revocation Flag, Revoke All Single Sign-On, Reset Multi-Factor Authentication Factors.

## Fulfillment and Integration

This template includes preconfigured integration using the 15Five connector to sync recognition achievements. Custom workflows can be further managed within Flow Builder.