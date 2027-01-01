---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b41a3ad0b760c42cd3aee02009fef50275598106aea5559bf1e8aa1a108ef745
title: Promotion API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_concept_biz_object_api_workflows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_biz_object_api_workflows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c99de0ff7ea4dc27f427f0b33b68d52718d0de74d8ea2e595c1da5766e438ec
description: The Promotion API lets external systems create and mass-load promotions by transforming a simple JSON structure into the platform's Business Object JSON format through configurable workflow steps.
products:
  - Consumer Goods
release: "264"
---
# Promotion API

The Promotion API lets external systems create and mass-load promotions by transforming a simple JSON structure into the platform's Business Object JSON format through configurable workflow steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

A transformation Apex engine in Processing Services transforms a simple JSON structure into BO (Business Object) JSON structure by applying Business Object API Workflow Steps.

The configuration for the BO API is given through Business Object API Workflows.

For example, you can use a transformation engine that's used in simple promotion creation to create a promotion by converting a simple promotion structure into the existing BO promotion structure through the application of Business Object API Workflow Steps. The transformation engine calls some core methods that are used to implement Business Object API Workflow Steps. You can leverage the existing logic that's defined using the core methods or define your own logic to apply transformations through the transformation engine.

- **[Create Business Object APIs](https://help.salesforce.com/s/articleView?id=ind.tpm_task_creating_business_object_apis.htm&release=264.0.0&type=5)**  
    Use the Business Object API to hold the header information for Business Object APIs for sales orgs.
- **[Create the Business Object API Entity](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_business_object_api_entity.htm&release=264.0.0&type=5)**  
    Use the Business Object API Entity to hold the entity definitions for the Business Object APIs that are used in workflows and in input and output entities.
- **[Create Business Object API Workflows](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_business_object_api_workflows.htm&release=264.0.0&type=5)**  
    Create a Business Object (BO) API Workflow record to define the steps applied to an object or sales org, such as transforming promotion JSON into the BO structure.
- **[Create Business Object API Workflow Steps](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_business_object_api_workflow_steps.htm&release=264.0.0&type=5)**  
    Create a Business Object API Workflow Step record to specify the Apex class, method, and other details that the Promotion API uses to transform incoming data.
- **[Core Business Object API Rule Definitions](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_core_business_object_api_rule_definitions.htm&release=264.0.0&type=5)**  
    Trade Promotion Management includes some methods that are used to create Business Object (BO) API Workflow Steps. These steps are used to create the output JSON that's used during BO API Transaction creation and mass-copy promotion.
- **[Business Object API Transaction Log](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_business_object_api_transaction_log.htm&release=264.0.0&type=5)**  
    The BO API Transaction Log object tracks the status of each promotion created, copied, or updated through an import, mass copy, mass update, or creation transaction.