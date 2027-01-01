---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4d741ca08c264f8d0da10b91a80d2edd15be96a58b768f0d9a2b4a62e3574cf
title: User Profile Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_user_profile_detail_napili.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_user_profile_detail_napili.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 684c11ed5bfcfb25da7eae05072d7cee22e79f1c994841d5ebc707548b5dadf5
description: The User Profile Summary component displays the user's contact information, title, address, and manager’s name. If nickname display is enabled for the site, other users’ nicknames are shown in place of the full name. The full name is shown when users view their own profiles.
products:
  - Experiences
release: "264"
---
# User Profile Summary

The User Profile Summary component displays the user's contact information, title, address, and manager’s name. If nickname display is enabled for the site, other users’ nicknames are shown in place of the full name. The full name is shown when users view their own profiles.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note The User Profile Summary and the User Profile Image components replace the User Profile Summary & Image component, which was deprecated in Winter ’21.

By default, all the information in a user’s profile is visible to all users in the site, including to unlicensed guest users accessing the site. To limit access to members’ information, use a custom user profile page layout. Hide fields that reveal sensitive information, such as phone, email, title, and manager.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Showing many user fields in a custom layout affects the performance of the profile view. We recommend showing no more than 8 fields.

Similarly, consider modifying the fields for unlicensed guest user profiles to show only the necessary information. For example, you could hide the manager field. For detailed instructions on customizing page layouts, see Salesforce Help.

You can add the User Profile Summary component to the Profile page. This component allows users to edit their profile information from the site. When viewing another user’s profile, you can click their address to see a Google map of their location.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note When viewing a site on a mobile device, the Google map appears below the address.

1. Select the **User Profile Summary** component in the page you're configuring.
2. To view properties for the component, select the Properties pane:
    
     
    | Property | Details |
    | --- | --- |
    | User ID | The system supplies this value so that authenticated users can view their own information. Don’t update this field. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample User Profile Summary component:

![User Profile Summary component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/napili_user_profile_detail.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")