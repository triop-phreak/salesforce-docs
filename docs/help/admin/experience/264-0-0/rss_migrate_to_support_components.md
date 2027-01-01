---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ae615720359fde68a9893686d3496210725e83a1274c244fc1e0635d3e49e56
title: Migrate to the Contact Support Form and Case Deflection Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_migrate_to_support_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_migrate_to_support_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac9f0792e7b23d8d48086e8a46f45fbdb04254cb4d27a3fe25ab1e7483911e77
description: "If you built your Experience Cloud site before Spring `18, you could be using the Create Case Form component. A revamped version, ushered in with Spring `18, has split the component into two: the Contact Support Form and the Case Deflection components. We recommend you update your existing site to use the new components, as future updates and improvements are made on Contact Support Form and Case Deflection. Moreover, the new components allow you to use the Case Deflection Dashboard to verify the efficacy of your site’s case deflection."
products:
  - Experiences
release: "264"
---
# Migrate to the Contact Support Form and Case Deflection Components

If you built your Experience Cloud site before Spring \`18, you could be using the Create Case Form component. A revamped version, ushered in with Spring \`18, has split the component into two: the Contact Support Form and the Case Deflection components. We recommend you update your existing site to use the new components, as future updates and improvements are made on Contact Support Form and Case Deflection. Moreover, the new components allow you to use the Case Deflection Dashboard to verify the efficacy of your site’s case deflection.

Replace the Case Create Form component with the Contact Support Form and Case Deflection components using the following steps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Enable Web-to-Case in your org if it’s not already enabled.

1. [Create a new page variation](https://help.salesforce.com/articleView?id=community_builder_page_visibilty_overview.htm&language=en_US) you can use for case deflection. In the Customer Service, make a variation of the Contact Support page. In the Customer Account Portal template, make a variation of the Contact Us page. We recommend the 2-column, 1:1 ratio layout.
2. Drag the Contact Support Form and Case Deflection components on the page. Configure the component properties.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note One of the properties on the Contact Support Form component is the global action used to create cases. Create [new global actions](https://help.salesforce.com/articleView?id=actions_overview_global.htm&language=en_US) in Salesforce Setup. For a global action to be used in the Contact Support Form component, it must be a **Create a Record** action type with the case object as the target.
3. Enable **Guest Access to the Support API**, and add the global actions you want to use.
    1. In Salesforce Setup, enter Sites in the Quick Find box and select **Sites**.
    2. Select the **Guest Access to the Support API** checkbox to enable it.
    3. Add your global actions to the **Selected Quick Actions** box.
        
        ![Selected global actions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/selected_global_actions.png)
    4. Click **Save**.
4. Configure your site’s guest user profile. Disable access to object permissions for guest users.
    
    ![Guest user profile with object permissions disabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/guest_user_crud.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note Your guest users could need object permissions for custom objects, or other functionality in your site. Test your implementation so you have the best object permission configuration for your site.