---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d12e7ce36ab0c7d5d00b2f1e40248c801ca18a94b3280c5c97fc24db96b2335d
title: Key Concepts for Territory Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_key_concepts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_key_concepts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbd6ca9139f8493fe3581d6de0910f15dba07fea5a8a57f5dde069bc972d1991
description: Read about relevant concepts before you take steps to implement Territory Planning.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Key Concepts for Territory Planning

Read about relevant concepts before you take steps to implement Territory Planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

- **[Dataset Concepts](https://help.salesforce.com/s/articleView?id=sales.territory_planning_key_concepts_data_sets.htm&release=264.0.0&type=5)**  
    Create territory plans using live Salesforce data or Salesforce data that you copy into datasets for Territory Planning.
- **[Territory Boundary Concepts](https://help.salesforce.com/s/articleView?id=sales.territory_planning_key_concepts_boundaries.htm&release=264.0.0&type=5)**  
    Define a type of territory boundary for each country in the datasets that you create in Territory Planning.
- **[Alignment Concepts](https://help.salesforce.com/s/articleView?id=sales.territory_planning_key_concepts_alignments.htm&release=264.0.0&type=5)**  
    Model your territories in alignments that you create from your datasets in Territory Planning. You then choose where to publish your alignments within Salesforce. You also get the choice to map alignment data to specific Salesforce fields or export the data to use in proprietary and third-party systems.
- **[Sharing and Permission Concepts](https://help.salesforce.com/s/articleView?id=sales.territory_planning_key_concepts_sharing.htm&release=264.0.0&type=5)**  
    Apply the principle of least privilege when you restrict access to datasets and alignments among teammates in Territory Planning.
- **[Boundary Data Update Cycle in Territory Planning](https://help.salesforce.com/s/articleView?id=sales.territory_planning_boundary_data.htm&release=264.0.0&type=5)**  
    Territory Planning doesn’t always reflect the latest boundary data for a specific country. The timing of when different regions process and validate updates or when you create alignments can affect the freshness of boundary data.
- **[API Access for Territory Planning](https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&release=264.0.0&type=5)**  
    Territory Planning relies on Salesforce API endpoints under /services/ and access to these endpoints typically requires that you turn on API access for users. To help you determine how to grant API access, review the Web Services APIs that Territory Planning depends on.