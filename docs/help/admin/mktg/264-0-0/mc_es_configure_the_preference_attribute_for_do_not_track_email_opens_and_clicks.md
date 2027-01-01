---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 620b1f8412d7e09fd1e841a91b276140f7641d766c6636eb1b35257f5924be5f
title: Configure a Preference Attribute for Do Not Track Email Opens and Clicks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_configure_the_preference_attribute_for_do_not_track_email_opens_and_clicks.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_configure_the_preference_attribute_for_do_not_track_email_opens_and_clicks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: debd0a1f4e463c2fcc51578149db70a97395b0a66da2cde45100d56dea18f539
description: Configure a DoNotTrack preference attribute to store subscriber’s preferences to not track email opens and clicks. To turn off only open tracking and keep click tracking, create a DoNotTrackOpens attribute instead. You can create a preference attribute only in a top-level business unit.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure a Preference Attribute for Do Not Track Email Opens and Clicks

Configure a DoNotTrack preference attribute to store subscriber’s preferences to not track email opens and clicks. To turn off only open tracking and keep click tracking, create a DoNotTrackOpens attribute instead. You can create a preference attribute only in a top-level business unit.

1. Click **Subscribers**.
2. Click **Preference Management**.
3. Click **Create**.
4. Name the new preference attribute.
    
    - DoNotTrack to turn off both email open and click tracking.
    - DoNotTrackOpens to turn off only email open tracking and continue click tracking.
    
    Make sure that you follow the naming convention of initial caps and no spaces for the attribute name.
5. Define the properties for this attribute.
    - To track email opens and clicks unless subscribers opt out, set the default value to No.
    - To turn off tracking email opens and clicks unless subscribers opt in, set the default value to Yes.
6. Click **OK**.

#### See Also

- [Profile and Preference Attributes in Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_profile_pref_attributes.htm&release=264.0.0&type=5 "Email Studio uses profile and preference attributes to store information about subscribers. The profile attribute contains information to characterize a subscriber profile. For example, each subscriber is asked to provide their birth date and email address. By default, every account has three profile attributes: Full Name, Email, and UserDefined, which is intended as a generic attribute that you can use as needed. By default, every account also receives an HTML Email preference attribute that is set to Yes. You can’t modify these attributes.")
- [Attribute Properties in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_subscriber_attribute_properties.htm&release=264.0.0&type=5 "Use this topic as reference as you configure subscriber attributes in Email Studio.")