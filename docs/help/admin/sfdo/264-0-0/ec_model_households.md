---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bd04d099ac27800808290c49615606182c3b387cd6317f718c7e4c2d28f5bff
title: Model Households, Groups, and Organizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_model_households.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_model_households.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e74063b35d6032cc331bc246fdb9c281b5bab951508584ef0c14f1d609efa1eb
description: Set up relationships to define how your learners and other accounts connect with one another, such as for representing households.
products:
  - Education
release: "264"
---
# Model Households, Groups, and Organizations

Set up relationships to define how your learners and other accounts connect with one another, such as for representing households.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To model households: | Education Cloud Full Access |

Education Cloud uses various objects to represent people, families, organizations, and relationships in your institution.

Person accounts represent nearly all individuals in Education Cloud. The only individual that a person account doesn't represent is a representative from an admissions consulting firm. Use contact records to represent these commissioned agents, who submit applications on behalf of the students that they represent.

To represent families, set up and create household accounts. To represent organizations, schools, colleges, departments, and services, use business accounts.

To represent relationships within your institution, use the Group Membership objects, including Account Contact Relationships and Contact Contact Relationships. These relationships link an individual to a household, other individuals, services, or organizations.

See Also:

- [Person Accounts](https://help.salesforce.com/s/articleview?id=sales.account_person.htm&type=5)
- [Group Membership and Households](https://help.salesforce.com/s/articleview?id=ind.group_membership.htm&type=5)
- [How Education Cloud Models Groups and Relationships](https://help.salesforce.com/s/articleview?id=ind.group_membership_how_education_cloud_models_groups_relationships.htm&type=5)