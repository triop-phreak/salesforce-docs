---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98f61d287c7e7f168a66a943233132d938175ba592e288419540e03089bbd3a2
title: Create a Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_create_a_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_a_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe3e340e3d4a1ed78ec0d620647b76146a16bbb4fff7a04ffd37c76852e5d75c
description: Create a filter to ensure that the intended Marketing Cloud Engagement contact enters your journey, follows a split activity path, or reaches the goal. Use contact data and journey data attributes in a filter as needed.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Filter

Create a filter to ensure that the intended Marketing Cloud Engagement contact enters your journey, follows a split activity path, or reaches the goal. Use contact data and journey data attributes in a filter as needed.

In entry sources, decision split activities, and other Journey Builder components, marketers can create a filter to admit contacts based on attribute values. Contacts that meet filter conditions are admitted. Filters consist of an expression, an attribute, an operator like **equals** or **begins with**, and a default or restricted value you choose. Create multiple expressions, and tell Journey Builder how they work together. Alternately, a filter can include attribute-to-attribute comparison. Compare contact and journey data attributes as needed.

1. To find attributes to use in the filter, click **Contact Data**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note Because journey data attributes are based on a snapshot of contact data, the attribute sets that appear after clicking **Contact Data** or **Journey Data**. Because journey data occurs after a journey is activated, you can’t use it to filter an entry source filter.
    
    - Click **Journey Data** for attributes in the state they were in when the contact entered the journey.
    - Click **Contact Data** for attributes in the state they’re in when evaluation occurs after the event occurs.
2. Find the attribute group that you want, and then the data extension and attribute.
    
    You can’t use encrypted fields and attributes that allow null values in an attribute-to-attribute comparison.
3. Drag the attribute into the filter expression.
    - When comparing attributes, drag another attribute to the right of the first attribute.
    - If you’re using multiple attributes in the filter expression, drag another attribute under the first attribute.
4. Select an operator.
5. Add a default text value or choose from a list of preconfigured values.
    - When using more than one attribute, group filter statements using **And** and **Or** operators.
    - If using more than two attributes in the filter, create subgroups by clicking between the attribute and the **And** and **Or** operators.

#### See Also

- [Profile and Preference Attributes in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_profile_pref_attributes.htm&language=en_US)
- [Use Restricted Values](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_use_restricted_values.htm&release=264.0.0&type=5 "To control the values available to select in the filter expression, an admin can use restricted values. Users who build the filter expression can choose from designated values only, not a default or blank value. In practice, restricted values are created in Contact Builder. Then when a user creates a journey, the dropdown menu used to set the attribute value displays a list of preselected values only.")
- [Configure a Wait Until API Event Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_until_api_event.htm&release=264.0.0&type=5 "Follow these steps to configure a Wait Until API Event activity in Journey Builder. This feature uses the same API events configured for journey entry events.")