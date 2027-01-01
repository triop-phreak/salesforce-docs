---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 421d2ec30cd41012f533e459d0ead5056dfaa27a65dd92d6f561fad55864a4da
title: ​Salesforce Industries Communications, Media, and Energy Party Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_data_models_tsalesforce_industries_communicationsmediaand_energyparty_model_666985.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_data_models_tsalesforce_industries_communicationsmediaand_energyparty_model_666985.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 367a3090288ab6e57ee2cc378b904b2bfbde8d776b15c4e09f2bf5d20f19c800
description: Any entity with which a customer does business is considered a party. All parties have a record in the Party__c object. Party relationships are useful for alternate relationships, such as contact-to-contact, account-to-account that are not partners, family relationships, and other relationships that do not fit the standard Salesforce relationship paradigm. The party model is proprietary intellectual property.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ​Salesforce Industries Communications, Media, and Energy Party Model

Any entity with which a customer does business is considered a _party_. All parties have a record in the Party\_\_c object. Party relationships are useful for alternate relationships, such as contact-to-contact, account-to-account that are not partners, family relationships, and other relationships that do not fit the standard Salesforce relationship paradigm. The party model is proprietary intellectual property.

Party relationships do not appear on the Account or Contact pages as related lists. Party relationships are usually given public read permissions unless you write code to handle custom Apex sharing.

People are stored in the Salesforce Contact object. Companies and other organizations are stored in the Company object.

In the Salesforce Account object, a record is created for any company, person, or another party who is a customer, client, or prospect. The Account record asserts the subset of parties that are considered relevant to sales and service. In multichannel uses, the Account record separately asserts which parties are accounts to which of the internal or channel partner businesses. Therefore, if more than one internal or channel partner business considers the same party differently—for example, it's a customer to one and a prospect to another—they are tracked in separate Account records.

The Account objectAccounts has also been extended to address billing. Industries Communications, Media and Energy clouds are not a billing system, but the Bill Line Item object exists to hold billing information under certain circumstances.

The data model has enhanced the following standard Salesforce objects:

- Opportunity
- Quote
- Order
- Asset
- Account
- Case
- Contract
- Product

The following custom objects are added to your org:

- Party Model
- Household
- CPQ
- Account (Complex)
- Premises

Because of the party model, you can organize your client base using groups that you can visualize with relationship graphs. The following are examples of relationships:

- Family relationships
    
    - Carlisle Cullen is the parent of Edward Cullen.
    - Bella Swan is the child of Charlie Swan.
- Corporate relationships
    
    - International Genetic Technologies owns Jurassic Park.
    - Yoyodyne Propulsion Systems is a subsidiary of Lectoid.
- Service provider relationships
    
    - John Hammond is the CEO of International Genetic Technologies.
    - Donald Gennaro is the advisor of John Hammond.
- Employment relationships
    
    - John Yaya is the president of Yoyodyne Propulsion Systems.
- Legal relationships
    
    - Alice Cullen is a beneficiary of Jasper Whitlock.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The relationship graph doesn't show the custom fields on the relationship records. You can use Vlocity Cards to display the data in the user interface.

When you have contacts that are associated with many accounts, you can take advantage of the Salesforce Contacts-to-Multiple Accounts feature to use the Account Contact Relation object. The Account Contact Relation object has a related list available. Salesforce synchronizes the object with the contact primary account. In addition, Salesforce leverages the data for other purposes, such as data visibility.

- **[Accounts in Communications, Media and Energy](https://help.salesforce.com/s/articleView?id=ind.v_data_models_t_accounts_667065.htm&release=264.0.0&type=5)**  
    The Communications managed package includes the following account record types to enhance your company's view of your customers.
- **[Cases in Communications, Media and Energy](https://help.salesforce.com/s/articleView?id=ind.v_data_models_t_cases_667125.htm&release=264.0.0&type=5)**  
    With Communications, you can create different Case records depending on the type of issue a customer is having. Create billing cases for customers with billing complaints. Create service cases if there is something wrong with the service provided or a product associated with that service.