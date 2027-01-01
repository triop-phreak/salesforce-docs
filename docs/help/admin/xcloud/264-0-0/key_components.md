---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d29186b619f0fc05ba2fc2e7bf5993d5fc4abe3f596072a81a2c1e8c78efc0c2
title: Key Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/key_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.key_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1e749711751b03e46d0ef455c6149fc5ad46781b0872d3856dcb215367aa6e3
description: Get to know the key components of loyalty processes.
products:
  - Loyalty Management
release: "264"
---
# Key Components

Get to know the key components of loyalty processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

You can configure Loyalty Processes using one or more of these components:

- Decision Table: Helps to define complex business rules in a simple tabular form. You can use a decision table when you want to define rules to generate output based on multiple inputs. Decision tables read business rules and decide the outcome for records in your org or for the values that you specify.
    
    To define business rules for loyalty programs and processes, you can only use decision tables of the type Standard. For more details, refer to the [Decision Table](https://help.salesforce.com/articleView?id=concept_decision_table.htm&language=en_US) help.
- Batch Management: Processes large volumes of data in your Salesforce org. Batch Management determines which records to process using batch jobs. It also tracks the status and health of batch jobs using Monitor Workflow Services.
    
    For more details, refer to the [Batch Management](https://help.salesforce.com/articleView?id=concept_batch_management.htm&language=en_US) help.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)
    
    Tip We recommend that you limit the size of your batch job parts to 200. You can explore larger batch job parts to optimize the performance of long-running processes.
- Data Processing Engine: Provides out-of-the-box job templates to calculate point balances, reset qualifying points, and expire points for your loyalty program members. You can customize any of the Data Processing Engine job templates, or you can create a job template that suits your business needs. You can also schedule any template to run at defined intervals.
    
    For more details, refer to the [Data Processing Engine](https://help.salesforce.com/articleView?id=concept_data_processing_engine.htm&language=en_US) help.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)
    
    Note The Loyalty Processes can be defined in Flows using Loyalty Actions or Loyalty APIs in Apex.