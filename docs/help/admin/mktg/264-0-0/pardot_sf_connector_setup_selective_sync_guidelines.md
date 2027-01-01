---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0732b40d40eb543330f3a11e6b38b8d191b7c9d9e39d547b5bc69af344423828
title: Guidelines for Using Marketing Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_selective_sync_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_selective_sync_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 302f997c152192a08b2107aa764608cb3e0573051db98e2b777584fca0d6a4b1
description: When using Marketing Data Sharing, keep these guidelines in mind.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Guidelines for Using Marketing Data Sharing

When using Marketing Data Sharing, keep these guidelines in mind.

- If you want to use Marketing Data Sharing rules for leads or contacts, criteria must be created for both leads and contacts.
- A lead or contact created by the Account Engagement [integration user](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_integration_user.htm&release=264.0.0&type=5 "The integration user is an automatically provisioned user that connects to Salesforce to sync data. After a Salesforce admin completes Account Engagement setup, the integration user allows the two systems to sync.") or [connector user](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_connector_user_parent.htm&release=264.0.0&type=5 "The connector user is a user that facilitates data syncing. These tasks apply only to business units that aren’t using the Pardot integration user.") match the Marketing Data Sharing rule criteria by default. When the record is created from Account Engagement, the field criteria used for that business unit's Marketing Data Sharing are automatically applied to the new lead or contact. For example, if the rule criteria is `region__c == EMEA`, a lead created from Account Engagement in this business unit automatically has its `region__c` field set to `EMEA`.
- The ObjectChangeLog isn’t supported in orgs with Marketing Data Sharing. If you previously used the ObjectChangeLog to selectively sync records with Account Engagement, convert your sharing preferences to Marketing Data Sharing rules.
- Pause the connector before you set up or edit Marketing Data Sharing rules. Otherwise, you risk syncing data to the wrong business unit.
- If you have multiple business units, you must add criteria for both leads and contacts in each business unit.
- Marketing Data Sharing rules must be unique for each Account Engagement business unit. If rules aren’t unique, sync issues can occur that skew your data.
- If you create a record in Salesforce that doesn’t meet Marketing Data Sharing rules, it isn’t created in Account Engagement. But if you later import a prospect into Account Engagement with the same email as that record, a new lead is created.
- If a Salesforce record stops meeting rule criteria, whether due to record updates or changes to rule criteria, the corresponding Account Engagement record is sent to the recycle bin.
- Prevent duplicate entries by using CRM ID to import prospects. Each prospect is directly matched and linked to a lead or contact record in Salesforce based on the ID.
- Imported prospects that don’t match Marketing Data Sharing rules are archived.
- Sometimes users send Account Engagement email to a lead or contact that doesn’t exist in a business unit. If the lead or contact doesn’t match the rule criteria, a prospect is created and archived immediately, and the email isn’t sent to the person.