---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 498b11c69b548924a6c4c91ae7abe1775cdc673863e1187cb07868df01467e70
title: Account Relationships and Account Relationship Data Sharing Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_partner_account_relationships_and_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_partner_account_relationships_and_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45350285e92ca52aaa999e6916989b022e2836d386840857ccadfac542f6406a
description: Account relationships and account relationship data sharing rules give you granular control over how account information is shared. They allow you to share object records related to an account, such as cases, opportunities, and contacts. The shared records don’t have to be owned by a user of that account, they just have to be associated with it. You can also determine the access level granted, such as read or write.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Account Relationships and Account Relationship Data Sharing Rules

Account relationships and account relationship data sharing rules give you granular control over how account information is shared. They allow you to share object records related to an account, such as cases, opportunities, and contacts. The shared records don’t have to be owned by a user of that account, they just have to be associated with it. You can also determine the access level granted, such as read or write.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

Account relationship data sharing rules allow you to define the criteria that are used to share object records with an external account. The data sharing rule defines the relationship type, the information that is shared, and the record access given to the account that is gaining access.

Once you’ve created your data sharing rule, you can use it to share data with an external account by creating an account relationship. The account relationship comprises the account that is sharing information, the account that is accessing those records, and the type of relationship they have.

Go to **Digital Experiences** | **Settings** and select **Enable Account Relationships** under **Account Relationship Settings**.

Learn more about account relationships in this video.

- **[Configure Account Relationship Data Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.networks_configure_account_relationship_data_sharing_rules.htm&release=264.0.0&type=5)**  
    After account relationships are enabled, set up an account relationship data sharing rule. This rule defines the relationship type, the type of information shared, and the record access granted.
- **[Create an Account Relationship](https://help.salesforce.com/s/articleView?id=platform.networks_configure_account_relationship.htm&release=264.0.0&type=5)**  
    When you’ve created an account relationship data sharing rule, assign it to an account relationship to begin sharing.
- **[View Shared Account Records in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.networks_view_account_relationship_data.htm&release=264.0.0&type=5)**  
    Once an account relationship data sharing rule is in effect, the shared information filters into the object list view of the account gaining access (Account From).
- **[Create Reports for Account Relationships](https://help.salesforce.com/s/articleView?id=platform.networks_account_relationship_report.htm&release=264.0.0&type=5)**  
    Create a custom report using the Account Relationship object to track your account relationships. Once you’ve created the report, share your information in a dashboard.
- **[Considerations When Using Account Relationships and Data Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.networks_account_relationship_considerations.htm&release=264.0.0&type=5)**  
    There are a few things to keep in mind when you use account relationships or Account Relationship Data Sharing rules.
- **[Best Practices for Account Relationships](https://help.salesforce.com/s/articleView?id=platform.networks_account_relationships_best_practices.htm&release=264.0.0&type=5)**  
    Looking for best practices and use cases to help you get the most out of your account relationships and account relationship sharing rules? You’ve come to the right place.