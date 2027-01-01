---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee6db8905ed73913008496d6f72ed66fdb8e90e04ddf5503ad9d03132a3fda5b
title: Define Fee Structure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_define_fee_structure.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_define_fee_structure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77d89f95bdaaa85ad784acce832bf9331359924a14e99869d148da74de08ee4a
description: Model student fees, such as tuition and meal plans, by using products grouped into price books. Associate these price books with specific academic terms or years to manage fees that change over time or vary by student.
products:
  - Education
release: "264"
---
# Define Fee Structure

Model student fees, such as tuition and meal plans, by using products grouped into price books. Associate these price books with specific academic terms or years to manage fees that change over time or vary by student.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud, <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;language=en_US&amp;type=5#revenue_licenses_areas_and_features__billing_features_by_license" target="_blank">Revenue Cloud Advanced, and the Revenue Cloud Billing licenses</a>.</td></tr></tbody></table>

- **[Add Products for Student Financials](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_products_for_student_financials.htm&release=264.0.0&type=5)**  
    Use products to model student fees such as in-state tuition, international student tuition, lab fees, and meal plans. After you create products, you link them together in price books that you associate with academic intervals such as the current fall term. You can create multiple price books for fees that change yearly or vary based on learner attributes.
- **[Associate a Pricebook with an Academic Interval](https://help.salesforce.com/s/articleView?id=sfdo.ec_associate_a_pricebook_with_an_academic_interval.htm&release=264.0.0&type=5)**  
    Specify that a pricebook applies for a given academic session, term, or year.
- **[Set Up an Academic Interval Structure](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_academic_interval_structure.htm&release=264.0.0&type=5)**  
    Build an academic interval structure to accurately represent your institution's schedule. This structure uses the academic year to define the entire year. Within that year, the academic term specifies periods for reporting and course offerings, which can also contain other nested time periods. Finally, the academic session specifies the exact time periods when courses are offered.