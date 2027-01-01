---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01a61c797985918b48bc96377cef01f3c0d9919b41bbc1bdeb5901cc24b1d082
title: Product Specification Hierarchy for Group Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_product_spec_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_product_spec_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed248dd5190bba2eabbee3610b37c791f9e33e5830647f5d9a0e912528d57a72
description: The product model for group benefits is built on a clear hierarchy where each layer serves a distinct purpose. The following table summarizes the role of each product spec, the type used, common attributes, and examples you’ll work with in the Medical Platinum model.
products:
  - Insurance
release: "264"
---
# Product Specification Hierarchy for Group Benefits

The product model for group benefits is built on a clear hierarchy where each layer serves a distinct purpose. The following table summarizes the role of each product spec, the type used, common attributes, and examples you’ll work with in the Medical Platinum model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

    
| Product spec | description | type | common attributes | example |
| --- | --- | --- | --- | --- |
| Product | Bundled root insurance product against which a policy is issued. | Product | \- | Medical Platinum, Medical HMO, Dental Gold |
| Group Summary | Bundled Product that can be either multi-instance representing the sub-group within a group census or single-instance representing the entire group census | Product Classification | TotalMembers, AverageAge, Number\_of\_Employee\_with\_Spouse | Executive, Manager, Associate |
| Group Census Member | Bundled product (multi-instance) that represents the members within a group, which is also a insured party. | Product Classification | Age, Name, Gender, SmokerStatus, IsObese | John Doe, Jane Doe |
| Coverage | Non-bundled product that represents the risks against which the insured party is covered. | Product | Total Members, Number of Employee+Spouse, Avg, Age | Orthodontia, Surgery, Out-Patient, Critical Illness |