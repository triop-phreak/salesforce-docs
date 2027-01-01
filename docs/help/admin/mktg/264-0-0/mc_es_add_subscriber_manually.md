---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51db02df34a4ca3a41668b4165655ebc44fd94e32b85bef3a437594ed1c2da88
title: Add a Subscriber Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_add_subscriber_manually.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_add_subscriber_manually.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3aa6b15f03316d022971eee0b274baebc0374c8ca13df177818fdaba66055e6
description: Create Subscriber steps you through defining an individual subscriber in Email Studio. When you add one subscriber, you have the option of creating another individual subscriber with the same attribute selections. This information applies to accounts with the enhanced subscriber features enabled. If your account doesn’t have this feature enabled, refer to Subscribers without Enhanced Subscriber Features.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Add a Subscriber Manually

Create Subscriber steps you through defining an individual subscriber in Email Studio. When you add one subscriber, you have the option of creating another individual subscriber with the same attribute selections. This information applies to accounts with the enhanced subscriber features enabled. If your account doesn’t have this feature enabled, refer to Subscribers without Enhanced Subscriber Features.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note If you're using a reseller or enterprise account and have enabled unsubscribe management, you can’t add email addresses that appear on the Marketing Cloud Engagement global unsubscribe list or your account-level unsubscribe list.

1. Click **Subscribers**.
2. Click **Lists**.
3. Click the name of a list you’re adding the subscriber to.
4. Click **Create**.
5. Click **Next** in the wizard's introductory dialog box.
6. Complete the subscriber identity fields.
    
    - Enter the full email address of the subscriber.
    - Click one of the profile attributes defined in your account to activate its data entry field.
        - If the attribute is set to accept specific values only, the data entry field is a drop-down list from which you select the desired value. Otherwise, the data entry field is a text box.
        - If a default value is defined for the attribute, that value is displayed in the data entry field.
        - Profile attributes displayed in red are required fields. Continue with the Create Subscriber wizard once these fields are completed.
    - Select or deselect one of the corresponding preference attributes as appropriate for this subscriber.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)
        
        Note For Enterprise Accounts, Channel Name is a required attribute field for all subscribers in your Enterprise administrator account. Associate each subscriber with an On Your Behalf account.
7. Click **Next**.
8. Expand the **My Lists** folder to view the lists defined in your account.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)
    
    Note If the email address you entered exists in your account, a prompt appears with the option for you to view the existing subscriber's properties. To continue, enter a different email address for your new subscriber.
9. To add the subscriber to lists, select each list. If you opened the wizard from a particular list, that list is already selected. Deselect it if desired.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)
    
    Note Every subscriber is added to your main All Subscriber list. Leave all other lists deselected if you don’t want to add the subscriber to any of your accounts' lists.
10. Click **Finish** when done choosing lists.
11. Create another individual subscriber if needed.
    1. To start with a copy of the profile and preference attributes you defined for the previous subscriber, select **Use attribute values from previous subscriber,** and click **Create**.
    2. To start from scratch, click **Create**.
12. When you’re done creating subscribers, click **Finish**.
    
    Your new subscriber exists in your All Subscribers list and in any lists you selected in the wizard.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)
    
    Note The subscriber isn’t automatically added to groups. If the subscriber's profile or preference attributes would make the subscriber eligible for a filtered group, refresh the group to add the subscriber.

#### See Also

- [Profile and Preference Attributes in Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_profile_pref_attributes.htm&release=264.0.0&type=5 "Email Studio uses profile and preference attributes to store information about subscribers. The profile attribute contains information to characterize a subscriber profile. For example, each subscriber is asked to provide their birth date and email address. By default, every account has three profile attributes: Full Name, Email, and UserDefined, which is intended as a generic attribute that you can use as needed. By default, every account also receives an HTML Email preference attribute that is set to Yes. You can’t modify these attributes.")