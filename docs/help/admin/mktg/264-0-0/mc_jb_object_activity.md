---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f75c0efeca1b0944ec11fc7ed5a0817ec5fd8f67af549365c6b853751794623
title: Object Activity in Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_object_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_object_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccb02f511cbdf530d73d59c75b423049aa1ecba9c798db0eea39cefa762fae8b
description: Use the Object activity in Journey Builder to create or update a Sales or Service Cloud record in an object. You can also use this activity to create or update a custom object.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Object Activity in Journey Builder

Use the Object activity in Journey Builder to create or update a Sales or Service Cloud record in an object. You can also use this activity to create or update a custom object.

For example, use the Object activity to create and update a custom policy record indicating that a customer has received the email confirmation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Make sure that custom objects are workflow-enabled so you can create or modify then with Object activity.

## Considerations for Mapping Fields

- Some objects include options based on the type of field selected. For example, fields that support a user or a group include an icon that allows you to choose one of these options.
- To update the record of the person who entered the journey, choose Assign to the Person in the Journey. For example, this activity is useful when the object record type changes after journey activation, such as leads converting to contacts after entering.
- To use the output of event objects or objects created automatically, select an ID from the journey data to select from a list of these objects.
- To update the record with a Marketing Cloud Engagement attribute value, search for the attribute or locate the attribute field containing that value.
- To map a Sales Cloud Number field to a Marketing Cloud Engagement field, set up and save the Number field as a Decimal field. Or set the data type of both fields to Text.
- If you use Assignment Rules to define conditions for processing Sales or Service Cloud cases, map the Owner ID when you configure a Case Activity.
- Users can only query objects and fields they're granted access to in their Profile and Permission Sets.

- **[Create an Object Record](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_object_record.htm&release=264.0.0&type=5)**  
    Use the Object activity in Journey Builder to create Sales and Service Cloud object records during a journey.
- **[Update an Object Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_object_activity.htm&release=264.0.0&type=5)**  
    Use the Object activity in Journey Builder to update Sales and Service Cloud object records that are created or updated by the journey or included in journey data.

#### See Also

- [Set Up Assignment Rules](https://help.salesforce.com/s/articleView?id=service.creating_assignment_rules.htm&language=en_US)