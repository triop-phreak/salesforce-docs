---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62eb79a20e262d7811937d0f4ad2319075a7add3a6b08d4ded1d247203581cad
title: Create WhatsApp Location Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_whatsapp_location_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_location_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c16584763a8175a47469f3c0eb70d161a4786c2973f26f702c75ad4987b56e5d
description: Share a clickable map of your business location—such as a store, ATM, or service center—with customers by adding a location header to a WhatsApp notification messaging component.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create WhatsApp Location Templates

Share a clickable map of your business location—such as a store, ATM, or service center—with customers by adding a location header to a WhatsApp notification messaging component.

- Your org has an active WhatsApp Business Account (WABA) connected to Salesforce.
- Location templates are supported in utility and marketing template categories only. Authentication templates don't support location headers.
- Real-time location sharing isn't supported. Location templates share a fixed, predefined location.
- Location templates work on both UCP and Enhanced WhatsApp channels.

 
| To do this | You need |
| --- | --- |
| Create messaging components | Customize Application AND View Setup and Configuration, OR System Administrator |

1. From Setup, enter Messaging Components in the Quick Find box, then select **Messaging Components**.
2. Click **New Component**.
3. Select **Notification**, then click **Next**.
4. Enter the plain text version of your message and click **Next**.
5. Enter a name and description for the component, then click **Done**. The Messaging Component Builder opens.
6. Click **Add Format** and select **External Template**, then click **Done**.
7. From the dropdown, select your WhatsApp Business Account, then click **Done**.
8. Click **Create New** to create a template with a location header. Or, select an existing approved template from the list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
    
    Note The location option is available for Utility and Marketing categories with default as the subcategory.
9. For the template header, from **Sample Media**, select **Location** as the header type.
10. Enter the location details:
    
    - **Latitude**: The latitude coordinate of the location.
    - **Longitude**: The longitude coordinate of the location.
    - **Address**: The street address of the location.
    - **Location Name**: A display name for the location (for example, "Downtown Branch" or "Main Warehouse").
11. Complete the remaining template fields (body text, buttons) as needed.
12. Click **Save** to save your changes and then click **Activate** to submit the template to Meta for approval.
13. After Meta approves the template, you can start using the template.

**Agent and Bot Experience**

- Agents see a preview of the template in the template selection wizard, including the location name and address.
- In the conversation window, agents see a clickable map link (if the admin entered a map URL) or a map view generated from the latitude and longitude values.

**Considerations**

- Location header templates are available for **utility** and **marketing** template types only.
- Real-time locations aren't supported. Each template shares a fixed location.
- All location fields (latitude, longitude, address, and location name) are required.
- Templates must be approved by Meta before they can be used in messaging conversations.
- The component renders in the customer's preferred language based on the Messaging End User Language.