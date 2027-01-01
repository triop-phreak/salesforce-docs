---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f03df1520ba79d55eb691525b2df8431c611d455b35dbc738354a56a994dffd
title: Configure a Large Group Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_a_large_group_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_a_large_group_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0282a4ce826381cef194c1ef1825a0dd1d2188f596187d49512552c1ecc13945
description: After you create a quote, configure it to provide the coverages needed.
products:
  - Insurance
release: "264"
---
# Configure a Large Group Quote

After you create a quote, configure it to provide the coverages needed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note The state of a quote affects the changes you can make to it. States in the Quote State Model can be configured to prevent certain changes. If a state is set up with No Delete selected, you can't remove insured items, parties, or coverages from a quote in that state. With No Update selected, quote line items are read-only in that state. For more information about state models, see [Overview of State Models, Transitions, Rules, and Actions](https://help.salesforce.com/s/articleview?id=ind.os_overview_of_state_modelstransitionsrulesand_actions_179897.htm&language=en_us&type=5).

- [Product Modeling Guidelines and Limitations for Large Group Quoting](https://help.salesforce.com/s/articleView?id=ind.insurance_product_modeling_guidelines_and_limitations_for_lg_quoting.htm&release=264.0.0&type=5 "An insurance product model is a structured definition of a product that a company sells, then services. A product model acts as a blueprint for an insurance product. In a group quoting scenario, a product is called a plan.")
- [Upload Group Census Data to a Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_upload_group_census_data_to_a_quote.htm&release=264.0.0&type=5 "To incorporate census information into a Group Benefits quote, upload it. The group member and dependent data in the census is used to create accurate quotes.")
- [Add Plans to a Large Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_add_plans_to_a_large_group_quote.htm&release=264.0.0&type=5 "To start configuring a large group quote, add a plan to it. You must add a plan to a quote before you can add coverages.")
- [Add Group Classes and Associate them with Large Group Plans](https://help.salesforce.com/s/articleView?id=ind.insurance_associate_large_group_plans_with_a_group_class.htm&release=264.0.0&type=5 "Group classes describe a group of plan subscribers who all receive similar or the same benefits. You can add them to plans on large group quotes. Users can associate plans in a quote with a Group Class from within the large group quoting UI.")
- [Add Optional Coverages to a Large Group Plan](https://help.salesforce.com/s/articleView?id=ind.insurance_add_optional_coverages_to_a_large_group_plan.htm&release=264.0.0&type=5 "Many plans include optional coverages that you can add and remove from the plan while you're creating a quote.")
- [Large Group Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_large_group_rating.htm&release=264.0.0&type=5 "Rating for large groups is based on the rating procedure defined on the plans included in the quote. Rating procedures are created in the Business Rules Engine as Expression Sets.")

- **[Product Modeling Guidelines and Limitations for Large Group Quoting](https://help.salesforce.com/s/articleView?id=ind.insurance_product_modeling_guidelines_and_limitations_for_lg_quoting.htm&release=264.0.0&type=5)**  
    An insurance product model is a structured definition of a product that a company sells, then services. A product model acts as a blueprint for an insurance product. In a group quoting scenario, a product is called a plan.
- **[Add Plans to a Large Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_add_plans_to_a_large_group_quote.htm&release=264.0.0&type=5)**  
    To start configuring a large group quote, add a plan to it. You must add a plan to a quote before you can add coverages.
- **[Add Group Classes and Associate them with Large Group Plans](https://help.salesforce.com/s/articleView?id=ind.insurance_associate_large_group_plans_with_a_group_class.htm&release=264.0.0&type=5)**  
    Group classes describe a group of plan subscribers who all receive similar or the same benefits. You can add them to plans on large group quotes. Users can associate plans in a quote with a Group Class from within the large group quoting UI.
- **[Add Optional Coverages to a Large Group Plan](https://help.salesforce.com/s/articleView?id=ind.insurance_add_optional_coverages_to_a_large_group_plan.htm&release=264.0.0&type=5)**  
    Many plans include optional coverages that you can add and remove from the plan while you're creating a quote.
- **[Large Group Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_large_group_rating.htm&release=264.0.0&type=5)**  
    Rating for large groups is based on the rating procedure defined on the plans included in the quote. Rating procedures are created in the Business Rules Engine as Expression Sets.