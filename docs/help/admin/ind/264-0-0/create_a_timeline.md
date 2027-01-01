---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb32da21f3bdc44152051b79e941960aeb894e968e30a6971e0c3fc99e09c49a
title: Create a Timeline for Contact Center Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_a_timeline.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_a_timeline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99438c4dc7e2bee67c53be2303e8bd32ee076f6da1b002b0ef36d224584dd945
description: Create a new timeline so that service agents to view details of the previous interactions with the customer
products:
  - Energy and Utilities
release: "264"
---
# Create a Timeline for Contact Center Console

Create a new timeline so that service agents to view details of the previous interactions with the customer

For more information, see [How Timeline Works in Salesforce](https://help.salesforce.com/s/articleView?id=ind.timeline_background.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Timeline, and then select **Timeline**.
2. Click **New Timeline**.
3. Enter a name and API name for the timeline.
4. Select the base object whose history you want to view on the timeline, and then save your changes.
5. To show the age of a record of the base object at the date and time of an event, on the Global Settings page, turn on Show Age, and then choose the field for calculating age.
    
    For example, if the base object is Account, a customer since 2019, then 2019 is shown alongside each event in the timeline.
    
    If you want to show the date that the account became a customer, select the **Customer Since Data** field.
6. Add related objects or record types to the timeline:
    1. On the Timeline Related Objects page, click **Add Related Object**.
    2. In the Add Related Object window, select a related object or record type that contains the information that you want to show.
        
        You can add up to five related objects or record types per base object.
    3. Select the field that relates the base timeline object to the record or object type, and then click **Next**.
        
        If a related object has only one lookup to the base object, then the field is autoselected and can't be changed.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
        
        Note To avoid permission conflicts, always select an unencrypted field.
    4. Add conditions for showing records on the timeline, and then click **Next**.
    5. Select the title, subtitle, and timestamp fields for the timeline events, and then click **Next**.
        
        Every event on a timeline has a title, an optional subtitle, and a timestamp sourced from fields in the related object.
    6. Select the fields and related lists that you want to show on the timeline, and then click **Add**.
7. To make the timeline available for use, activate the timeline.