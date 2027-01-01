---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4ca4aeb630c6ac9add504a22d7e067a70a15d52feab0d35dfddcd6c06c3f0b2
title: Qualify an Existing Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_qualify_an_existing_object_180021.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_qualify_an_existing_object_180021.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f2dd9830751b56418dd911ca61d8fd447ba0150f45ea38ba9cc634d1a15f446
description: If you're considering using an existing object that isn't Asset, Contract, Quote, InsuranceClaim__c, or Application__c, make sure that it isn't an abstract object such as Activity or Scorecard.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Qualify an Existing Object

If you're considering using an existing object that isn't Asset, Contract, Quote, InsuranceClaim\_\_c, or Application\_\_c, make sure that it isn't an abstract object such as Activity or Scorecard.

To ensure that an existing object is usable in a State Model:

1. In Lightning Experience, click the gear icon. Select **Developer Console** from the menu.
2. Click the **Query Editor** tab near the bottom of the Developer Console window.
3. Enter a `Select Id from Object` query in the Query Editor pane, for example:
    
    ```
    Select Id from Activity
    ```
    
    The object is usable if a list of Ids appears. The object is not usable if you see an error message like this:
    
    ```
    entity type Activity does not support query
    ```

[Configure the State Field](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_state_field_180119.htm&release=264.0.0&type=5 "One of the fields in the base object must have values that match all the State Model's state names. (Additional values are allowed.) Using a text field is required, and using a picklist is recommended. If you are using Asset, Contract, Quote, InsuranceClaim__c, or Application__c, a Status field already exists for this purpose, and you can add values to it if necessary. If the Status field isn't suitable for your State Model or you are using a different object, you can choose a different field or create a new one.")