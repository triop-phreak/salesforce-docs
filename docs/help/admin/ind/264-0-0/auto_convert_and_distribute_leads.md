---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93e08f4e17e742f2b30b7db31605e05a547240344a114b0437453d90a8b242ac
title: Convert Leads Into Opportunities and Distribute with Dealers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_convert_and_distribute_leads.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_convert_and_distribute_leads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2562cfd8299ea7adbbba43e8ac975c0e3a58ea6e391cd95cca0f4875e0cfbd88
description: Expand your customer pipeline by successfully qualifying and converting leads into opportunities. With automatic conversion of lead products and lead preferred sellers to opportunity products and opportunity preferred sellers, retain key information about a prospect’s preferences until a deal is finalized. If a sales rep knows which dealership or products the customer is interested in, the rep can base their sales efforts and engagements on the information. OEMs can also assess the quality of leads better at the opportunity stage if they know which sources provided a specific lead. OEMs can match leads with preferred dealer groups and share the lead information. While most OEMs distribute leads with dealer groups, some OEMs convert leads themselves and distribute opportunity records with dealer groups.
products:
  - Automotive
release: "264"
---
# Convert Leads Into Opportunities and Distribute with Dealers

Expand your customer pipeline by successfully qualifying and converting leads into opportunities. With automatic conversion of lead products and lead preferred sellers to opportunity products and opportunity preferred sellers, retain key information about a prospect’s preferences until a deal is finalized. If a sales rep knows which dealership or products the customer is interested in, the rep can base their sales efforts and engagements on the information. OEMs can also assess the quality of leads better at the opportunity stage if they know which sources provided a specific lead. OEMs can match leads with preferred dealer groups and share the lead information. While most OEMs distribute leads with dealer groups, some OEMs convert leads themselves and distribute opportunity records with dealer groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

- **[Create and Deploy Mappings for Automotive Lead Management](https://help.salesforce.com/s/articleView?id=ind.auto_create_deploy_mappings.htm&release=264.0.0&type=5)**  
    Convert lead line items into opportunity line items and lead preferred sellers into opportunity preferred sellers automatically when you convert a lead into an opportunity. For custom fields ad additional attributes, use the ObjectHierarchyRelationship metadata API to create and deploy field mappings.
- **[Map Custom Fields for Lead and Opportunity Products and Preferred Sellers](https://help.salesforce.com/s/articleView?id=ind.auto_map_custom_fields_lead_opportunity.htm&release=264.0.0&type=5)**  
    Create custom fields on Lead Line Item and Lead Preferred Seller objects to suit your business requirements. Create similar custom fields on Opportunity Product and Opportunity Preferred Seller objects. Then, use the ObjectRelationshipHierarachy Metadata API to map the custom fields between the source and target objects. If the lead is converted to an opportunity, these custom field values are automatically populated when the Lead Line Item and Preferred Seller records convert to Opportunity Line Item and Preferred Seller records.
- **[Manage Opportunity Products and Preferred Sellers](https://help.salesforce.com/s/articleView?id=ind.auto_manage_opp_products_sellers.htm&release=264.0.0&type=5)**  
    When a Lead is converted into an Opportunity, the related Lead Line Item and Lead Preferred Seller records are also automatically converted into Opportunity Product and Opportunity Preferred Seller records. A dealer working on the opportunities can easily refer to the products that the lead is interested in, the type of transaction the lead wants, the dealers the lead prefers, and the source that provided the lead. Persisting lead information throughout the opportunity lifecycle ensures focused and effective engagement with the customers.
- **[Distribute Leads or Opportunities with Dealer Groups](https://help.salesforce.com/s/articleView?id=ind.auto_distribute_leads_opportunities.htm&release=264.0.0&type=5)**  
    Automotive original equipment manufacturers (OEMs) can distribute leads or opportunities with dealer groups based on information such as the type of items the lead is interested in or the type of dealers they prefer. Use lead line items and lead preferred sellers to capture and share lead preference information.