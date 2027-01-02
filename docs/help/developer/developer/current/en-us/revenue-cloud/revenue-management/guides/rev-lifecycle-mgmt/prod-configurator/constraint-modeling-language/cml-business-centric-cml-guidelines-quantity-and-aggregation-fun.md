---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca9f65cea88a5fcc21650ecd1dcae8b33bfc77c2cefb08939d3d82a3f0ea5699
title: Business-Centric Constraint Modeling Language (CML) Guidelines
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-business-centric-cml-guidelines-quantity-and-aggregation-fun.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-business-centric-cml-guidelines-quantity-and-aggregation-fun.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df93802b6452e7d9ee74d0ad8f147f7e9796aabb17ec7feb8fd78aec3c1b125d
products:
  - Revenue Cloud
---

# Business-Centric Constraint Modeling Language (CML) Guidelines

Constraint Modeling Language (CML) must accurately calculate the total sum or aggregate of specific attributes like quantity or userCount across child components, especially in complex configurations requiring group-level aggregation

The main modeling obstacles when performing aggregation in CML involve:

-   Initialization Errors: Preventing runtime errors, such as `NullPointerException`, which can occur if derived aggregate attributes lack explicit domains.
-   Circular Dependencies: Avoiding calculation loops where the parent and children mutually rely on aggregated totals, often involving the `total()` function. If these loops are not broken, the aggregated variable becomes "not bound", which causes the solution to fail.

## User Workflow

As a sales representative, when I am configuring a bundle product in the Configurator window, I modify the quantities or specific attributes of the individual child components. I expect the constraint engine to immediately and accurately calculate the overall aggregated totals for the parent product, such as the totalItemCount or sumOfUsers.

-   **[Business-Centric CML Examples](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-business-centric-cml-examples.md)**  


    These Constraint Modeling Language (CML) structures implement quantity aggregation and resolve calculation dependencies.


