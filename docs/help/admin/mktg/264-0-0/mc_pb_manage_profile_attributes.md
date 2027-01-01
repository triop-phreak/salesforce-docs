---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bcc62638c01d100eff9c75ae5e636455a3b16753828f79092aed391c1b4a786
title: Add or Edit Profile Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_manage_profile_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_manage_profile_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ce671f53924ac53cafe56116e02b703d72284da95f74d4339b869e3b2c5e2ae
description: You can add and edit attribute values.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Add or Edit Profile Attributes

You can add and edit attribute values.

1. In Einstein Content Selection Settings, in the Configure Profile Attributes section, click **Edit**.
2. Click **Manage Attributes**.
3. Select the data extension that includes the profile attribute that you want to add.
4. Click **Next**.
5. Set the notification and sync settings, if necessary.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)
    
    Tip You can set the data extension to sync on a recurring schedule.
6. Click **Next**.
7. Select the attribute to add.
8. If weather is enabled, choose the location attributes for the profile.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
    
    Note
    
    - For a full list of supported countries, see Accuweather’s [supported locations](https://developer.accuweather.com/core-weather/list#countries-list-by-region-code).
    - Postal codes are fully supported in the United States, Canada, the United Kingdom, and Germany. We recommend you use the city as a backup in countries where the postal codes are only partially supported. This includes Andorra, Argentina, Australia, Austria, Belgium, Brazil, Bulgaria, Croatia, Czech Republic, Denmark, Finland, France, Guatemala, Hungary, India, Italy, Luxembourg, Mexico, Moldova, Netherlands, New Zealand, Norway, Poland, Russia, Slovakia, Slovenia, Spain, Sweden, Switzerland.
    - Provide the location using either City and Postal Code, or Latitude and Longitude coordinates that are supported to the 100th decimal place.
    - You can provide City, State, and Country names in a local language instead of its English equivalent For example, you use the city name København instead of Copenhagen. When using a non-English location name, indicate the language by providing a column in the profile data extension named Language and include the standardized [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) language code. In this example, the Language column includes the ISO code NL to indicate the correct language.
9. Click **Next**.
10. If necessary, edit the attribute’s values. To define one or more values for this attribute, click **Add Value**.
11. Save your work.