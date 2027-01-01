---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d54344da728e5aac1d038480798437dc980f3cdd02029b717fd24d4ff26824f
title: Considerations for Transforming the Individual Data Model to Person Accounts in Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_transform_consider.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_transform_consider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30d4890d5b5b1d0b6c200e51facf8c94cfb4f94d851033b412304afd0dc09930
description: Review these considerations to determine whether transforming the individual data model to person accounts in Financial Services Cloud is right for your company.
products:
  - Financial Services
release: "264"
---
# Considerations for Transforming the Individual Data Model to Person Accounts in Financial Services Cloud

Review these considerations to determine whether transforming the individual data model to person accounts in Financial Services Cloud is right for your company.

After the person accounts model is enabled, you can’t disable it. This restriction is valid across Salesforce and not limited to Financial Services Cloud.

Review your technical architecture and the customizations that you’ve made to the following to ensure compatibility with person accounts:

- Triggers, flows, and workflow rules
- Components
- Reports

Before switching from the individual data model to person accounts, be aware of the following:

- Sharing—If you enable person accounts, your options for Organization-Wide Defaults (OWD) sharing are limited to either Controlled by Parent on Contact or Private on Account and Contact.
- Business processes—If your org includes business accounts, contacts, and person accounts, consider whether you need to write separate business processes or workflows.
- Integration—Integrations between Salesforce and third-party systems via the API use the Account object to access person accounts. You can query and update the Contact object via the API, but person accounts are created with the Account object.
- AppExchange packages—Many applications designed for the Account and Contact objects work with person accounts. Check whether your third-party applications support person accounts.

After switching to person accounts:

- Use the Activities Lightning component, not the Client Activities component, to display the activity timeline for a person account.
- Use the standard Chatter Feed component, not the Client Collaborate component, for collaboration.

#### See Also

- [Person Accounts](https://help.salesforce.com/articleView?id=account_person.htm&type=0&language=en_US)
- [Considerations for Using Person Accounts](https://help.salesforce.com/articleView?id=account_person_behavior.htm&type=0&language=en_US)
- [Person Accounts Implementation Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/impl_person_accounts.pdf)