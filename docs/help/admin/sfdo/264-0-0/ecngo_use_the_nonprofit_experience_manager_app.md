---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 533e0599806026db803ef2cdeb5abdd4b6c78c46a347ae8b540832130bb50939
title: Use the Nonprofit Experience Manager App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ecngo_use_the_nonprofit_experience_manager_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ecngo_use_the_nonprofit_experience_manager_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f916408142c2d20294bb5de0297c210148f3e5cccc30a86a73717c54277831a5
description: Now that you've installed the app and set up user access, let's add communication and subscription management.
products:
  - Nonprofit
release: "264"
---
# Use the Nonprofit Experience Manager App

Now that you've installed the app and set up user access, let's add communication and subscription management.

- **[Create Communications for Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=sfdo.ecngo_use_the_nonprofit_experience_manager_app.htm&release=264.0.0&type=5)**  
    Data Use Purposes represent the communications and subscriptions for your site. For example, a data use purpose could be monthly email newsletters.
- **[Add Communications to Your Site with the Preference Manager Component](https://help.salesforce.com/s/articleView?id=sfdo.ecngo_use_the_nonprofit_experience_manager_app.htm&release=264.0.0&type=5)**  
    After relating a communication to a Data Use Purpose, you need to expose it on your site using the Preference Manager Component. You can include up to 10 types of Data Use Purposes in the component.
- **[Map Site Registration Fields to Contact Fields](https://help.salesforce.com/s/articleView?id=sfdo.ecngo_use_the_nonprofit_experience_manager_app.htm&release=264.0.0&type=5)**  
    Set up mappings so that information entered into registration fields automatically maps to a Contact record, preventing the creation of duplicate records
- **[Set Up Duplicate Rules](https://help.salesforce.com/s/articleView?id=sfdo.ecngo_use_the_nonprofit_experience_manager_app.htm&release=264.0.0&type=5)**  
    Set up duplicate rules to ensure that Salesforce doesn't create duplicate Contacts when people register on your Nonprofit Experience Cloud site. For example, set up a duplicate rule for Email so that a person can't register multiple times with the same email address.

## Create Communications for Your Experience Cloud Site

Data Use Purposes represent the communications and subscriptions for your site. For example, a data use purpose could be monthly email newsletters.

1. In the Nonprofit Experience Manager app, click the **Data Use Purpose** tab.
2. Click **New**.
3. Enter a name for the communication.
4. Optionally, enter a description.
5. Make sure to include the opt-out checkbox.
6. Save your work.

## Add Communications to Your Site with the Preference Manager Component

After relating a communication to a Data Use Purpose, you need to expose it on your site using the Preference Manager Component. You can include up to 10 types of Data Use Purposes in the component.

1. In the Quick Find box in Setup, enter Sites, then select **All Sites** under Digital Experiences.
2. In the row for your site, click **Builder**.
3. Click the Preference Manager component on your page. If the component isn't on your page, drag it over from the Custom Components section of the Components list.
4. In a Communication Preference field, select your communication.
5. In the corresponding Communication Type field, select the method of communication.
6. Be sure to preview, then publish the changes to your site.
7. Have more than 10 communications you want to display? Add another Preference Manager component to the page and follow the same steps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_experience_manager_app-264-0-0-production-enus/1c3f0f8a-ae41-4d74-b974-4f7e33ab62d8/images/icon_note.png)

Note If you later delete a Data Use Purpose, make sure you also remove it from the Preference Manager and republish your site.

## Map Site Registration Fields to Contact Fields

Set up mappings so that information entered into registration fields automatically maps to a Contact record, preventing the creation of duplicate records

1. Click the **Contact Registration Mapping** tab.
2. Click **New**.
3. Select the Registration Field to map.
4. Select one or more Contact fields to map to and move them to the Selected list.
5. Save your work.

## Set Up Duplicate Rules

Set up duplicate rules to ensure that Salesforce doesn't create duplicate Contacts when people register on your Nonprofit Experience Cloud site. For example, set up a duplicate rule for Email so that a person can't register multiple times with the same email address.

1. In the Quick Find box in Setup, enter duplicate rules, then click Duplicate Rules.
2. Click **New Rule**, the select **Contact**.
3. Give the rule a name and description.
4. Select the Record-Level Security.
5. Choose what you want to have happen when duplicate information is entered.
6. Set the conditions you want to use for the fields.
7. Save and activate the rule.

[Customize Duplicate Rules](https://help.salesforce.com/s/articleview?id=sales.duplicate_rules_create.htm&type=5) has more detailed instructions if you want a bit more info.