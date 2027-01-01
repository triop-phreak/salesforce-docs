---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 557e9e26f7e8ff45d29b06118f9d746ed6dd98138f8a07c841bd633e3dafe1f1
title: How Is a Person Modeled in Financial Services Cloud?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_model_person_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_person_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43028d824194470e72346ac4c45230fb44a4e40adfe03f54670e4af2e28dbbe0
description: "Financial Services Cloud represents a person in one of two ways: person accounts or the individual model. Person accounts provide better support for B2C activities for most organizations and are enabled in FSC trial orgs and new installations. Salesforce supports the individual model for FSC orgs with existing individual model implementations only."
products:
  - Financial Services
release: "264"
---
# How Is a Person Modeled in Financial Services Cloud?

Financial Services Cloud represents a person in one of two ways: person accounts or the individual model. Person accounts provide better support for B2C activities for most organizations and are enabled in FSC trial orgs and new installations. Salesforce supports the individual model for FSC orgs with existing individual model implementations only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[Person Accounts](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_person_account.htm&release=264.0.0&type=5)**  
    Person accounts store information about a person by combining certain account and contact fields into a single object experience. To end users, a person account record appears and functions as a single record.
- **[The Individual Model](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_individual_client.htm&release=264.0.0&type=5)**  
    The individual model uses a combination of the standard Account and Contact objects, coupled in a unified object view of a person. The standard objects have been extended with custom fields, record types, and more.

#### See Also

- [Person Accounts](https://help.salesforce.com/articleView?id=account_person.htm&type=0&language=en_US)
- [Considerations for Using Person Accounts](https://help.salesforce.com/articleView?id=account_person_behavior.htm&type=0&language=en_US)
- [Person Accounts Implementation Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/impl_person_accounts.pdf)