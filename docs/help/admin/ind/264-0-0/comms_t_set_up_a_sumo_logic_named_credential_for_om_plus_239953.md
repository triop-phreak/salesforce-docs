---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 858221880f08d57fc51ea48da74d2c47cf999b920270c31186d9b90f9370b0a1
title: Set Up a Sumo Logic Named Credential for OM Plus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_set_up_a_sumo_logic_named_credential_for_om_plus_239953.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_a_sumo_logic_named_credential_for_om_plus_239953.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28f4e675f2c4c1271ace5d55bae22df2ff02cfc409467fa2596f6b0b9ef986a3
description: The last thing to do in the process of Sumo Logic integration is to set up a new named credential using the URL that you get from Cloud Engineering.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up a Sumo Logic Named Credential for OM Plus

The last thing to do in the process of Sumo Logic integration is to set up a new named credential using the URL that you get from Cloud Engineering.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

Before you can do these steps, you must have received the relevant web hook (URL) from Salesforce Customer Support

To set up a named credential with the correct information for receiving alerts to Sumo Logic, follow these steps:

1. Click the **Setup** button to open Setup.
    
    ![An image of the Setup button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-setup_btn_setup_sel.png)
2. In the Quick Find box, start typing Named Credentials, then click **Named Credentials**.
    
    ![An image of the Quick Search field and the Named Credentials option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_search_named_cred.png)
    
    The Named Credentials window opens.
3. Click **New Named Credential**.
    
    ![An image highlighting the New Named Credentials button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_new_named_cred.png)
4. Enter the following information, then click **Save**.
    
    - In both the Label and the Name fields, type: OMPMSumoLogicStatusLog
    - In the URL field, enter the URL given to you by Salesforce Customer Support.
    
    ![An image highlighting the Label, Name, and URL fields on the window to create a new named credential.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_named_cred_sumo.png)