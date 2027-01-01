---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e26e232fa18685c9872f16e39d84ab3c5071ecb00f81656f8c4743638c76cfa1
title: Override Member Plan Configurations on a Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_bespoke_override_member_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_override_member_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ddd313c96387cee1809d81cbef3966cb87ba5de075cdc18c31ada0567ff0b19
description: Configure an individual group member with plan, coverage, or attribute values that differ from the standard group class configuration. The quote remains based on the group's standard group class configuration while the selected member receives the required exception.
products:
  - Insurance
release: "264"
---
# Override Member Plan Configurations on a Quote

Configure an individual group member with plan, coverage, or attribute values that differ from the standard group class configuration. The quote remains based on the group's standard group class configuration while the selected member receives the required exception.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- The group census is uploaded and contains the member you want to configure.
- The group census has the applicable Census Rating Type.
- The quote uses the same account as the group census.
- The quote type is New Group Business.
- The quote dates fall within the census effective and expiration dates.
- The quote includes the applicable group insurance product.
- The member has an applicable override type configured.

After the group census is uploaded, use the group insurance quote to apply the member-specific configuration identified in the census.

1. Navigate to Quotes.
2. Open the group insurance quote, and then open Group Quoting LWC.
3. Find the root product and expand the applicable group class.
4. From the Group Census Classification Summary row's action menu, select **Override Member Plan Configuration**.
5. On the Member Override screen, find the member you want to configure.
    
    Members are grouped by group class and appear on the Override Enabled or Override Disabled tab. The Override Enabled tab lists members configured for Override Attributes or Override Plans and Attributes. Dependents appear under their primary member.
6. If the member appears on the Override Disabled tab, select **Override Attributes** or **Override Plans and Attributes** from the member's action menu.
    
    The member moves to the Override Enabled tab.
7. On the Override Enabled tab, open the member's action menu and select **Override Plan Configuration**.
    
    The member's default configuration for their group class opens.
8. Update the member's plan or coverage configuration.
    - For Override Attributes, change attribute values for plans or coverages already available to the member. For example, Rajesh can change the Extended Care deductible to $0 without selecting a different plan or coverage.
    - For Override Plans and Attributes, select additional plans or coverages and change their attribute values. For example, Anita Sharma can select Extended Care even though it isn't part of the standard Manager configuration, and set the Out Patient in-network coverage deductible to $100.
9. Save the member's configuration.
    
    The member's status changes to Overridden Attributes or Overridden Plans and Attributes.
10. Rate the affected quote product.
11. From the applicable Group Census Classification Summary row's action menu, select **View Member-Level Cost** to review the member's updated premium, tax, and fee amounts.