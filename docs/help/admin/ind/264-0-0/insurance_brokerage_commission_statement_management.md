---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe1d68778b552850a654e96a90d66e1ce5687cdbe4d8cbadd3c789c7cddd5709
title: Commission Statement Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_commission_statement_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_commission_statement_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cbdc502e88187308579f36ec0640de89b55c1b510f39617351d120f75910ecf
description: Calculate the producer commission amounts based on the commission amount and active split arrangement definition, and then create the producer commission records. The commission statement processing feature intakes the carrier commission statement through a CSV file upload or client-configured process.
products:
  - Insurance
release: "264"
---
# Commission Statement Management

Calculate the producer commission amounts based on the commission amount and active split arrangement definition, and then create the producer commission records. The commission statement processing feature intakes the carrier commission statement through a CSV file upload or client-configured process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

- **[Create a Commission Statement and Related Line Items](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_commission_statement_and_line_items_create.htm&release=264.0.0&type=5)**  
    Create a commission statement that summarizes the total commission earned by a producer or salesperson over a specific period, such as a month or a quarter. The statement provides a detailed breakdown of the commission amounts and the sources from which they are derived. Ensure transparency and accountability, by helping producers understand how their commission is calculated and from which sales or policies it’s generated.
- **[Process a Commission Statement](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_commission_statement_process.htm&release=264.0.0&type=5)**  
    To process a commission statement, click the Process button on the respective commission statement record page or call the commission processing API.