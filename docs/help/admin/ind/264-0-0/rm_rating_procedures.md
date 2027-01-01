---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74aa5e0dc0c7728523d8b8b1cbc37febde5d67086decbb12e74a92f05cd01f4c
title: Rating Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_rating_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_rating_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3ebfbbd3fd2d88ccddb1fb06ed94143ce1988928eeaf6d3ae564ce89a1f2bf7
description: Rating procedures are customizable, ordered stacks of rating elements that are used to calculate the final net rate of a usage resource. Each rating element forms a step in a rating procedure. Rating elements call appropriate lookup tables to perform the rating calculations.
products:
  - Revenue Cloud
release: "264"
---
# Rating Procedures

Rating procedures are customizable, ordered stacks of rating elements that are used to calculate the final net rate of a usage resource. Each rating element forms a step in a rating procedure. Rating elements call appropriate lookup tables to perform the rating calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

- **[Know Your Rating Procedures](https://help.salesforce.com/s/articleView?id=ind.know_your_rating_procedures.htm&release=264.0.0&type=5)**  
    Understanding the distinctions between Default Rating Procedure and Negotiable Rating Procedure is key to optimizing your billing processes in Salesforce. Each procedure caters to different scenarios, from straightforward volume-based pricing to complex, usage-driven negotiations.
- **[Prerequisites for Building Rating Procedures](https://help.salesforce.com/s/articleView?id=ind.rm_prereqs_to_build_rating_procedures.htm&release=264.0.0&type=5)**  
    Before you create rating procedures and add elements to them, complete these prerequisites.
- **[Explore Available Rating Elements in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rm_rating_elements.htm&release=264.0.0&type=5)**  
    Rating elements are the building blocks of a rating procedure. A new rating procedure is always blank, and each added element forms a step in the rating procedure. Use the available rating elements to form logical steps in the rating procedure.