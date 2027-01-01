---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3261283a203b2603556a1098fee7b80cd8a01d3053d3e7fb4e62de5586f8567
title: Transform the Individual Data Model to Person Accounts in Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_person_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_person_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffd3af512844ddb29b430007f958a9fca6bc2bbe6d1690849296ecf964174c54
description: Person accounts are the Salesforce platform solution for B2C activities. If you currently use the individual model in your Financial Services Cloud org, you can migrate to person accounts for a simplified, customizable user experience. Financial Services Cloud enables person accounts in trial orgs and new installations.
products:
  - Financial Services
release: "264"
---
# Transform the Individual Data Model to Person Accounts in Financial Services Cloud

Person accounts are the Salesforce platform solution for B2C activities. If you currently use the individual model in your Financial Services Cloud org, you can migrate to person accounts for a simplified, customizable user experience. Financial Services Cloud enables person accounts in trial orgs and new installations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note

You can’t disable person accounts after they’ve been enabled for your org. Before migrating to person accounts in Financial Services Cloud, create a sandbox to preview how person accounts affect your technical architecture and customizations.

Account.Phone and Account.Fax fields are preserved during the conversion. Contact.Phone and Contact.Fax fields don’t carry over from the individual data model to person accounts after conversion.

If you currently use person accounts in your non-Financial Services Cloud org, you may have the option of upgrading to Financial Services Cloud without migrating to a new org. For more information, contact your account manager.

- **[Enable and Configure Person Accounts in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_person_acct.htm&release=264.0.0&type=5)**  
    Complete these steps to enable and configure person accounts for your org.
- **[Create and Configure Custom Record Types for Individuals and Groups in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_custom_record_type.htm&release=264.0.0&type=5)**  
    If your users have individuals or groups that don’t fit the default record type, you can create and configure a custom record type.
- **[Set Up Lead Conversion and Referral Management for Person Accounts in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_lead_conversion_and_referral_management_for_person_accounts.htm&release=264.0.0&type=5)**  
    iTo support conversion to person accounts, remove the Company field from your Lead and Referral page layouts.
- **[Convert Individual Model Account and Contact Records to Person Account Records in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_transform_ia_to_pa.htm&release=264.0.0&type=5)**  
    Complete these steps to transform the individual data model to person accounts in Financial Services Cloud.
- **[Disable Updates to the Primary Contact Field on Accounts in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_disable_primary_contact_id.htm&release=264.0.0&type=5)**  
    Use the Disable Primary Contact ID setting to remove the use of the Primary Contact field in Financial Services Cloud orgs.
- **[Considerations for Transforming the Individual Data Model to Person Accounts in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_transform_consider.htm&release=264.0.0&type=5)**  
    Review these considerations to determine whether transforming the individual data model to person accounts in Financial Services Cloud is right for your company.

#### See Also

- [Person Accounts](https://help.salesforce.com/articleView?id=account_person.htm&type=0&language=en_US)
- [Considerations for Using Person Accounts](https://help.salesforce.com/articleView?id=account_person_behavior.htm&type=0&language=en_US)
- [Person Accounts Implementation Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/impl_person_accounts.pdf)