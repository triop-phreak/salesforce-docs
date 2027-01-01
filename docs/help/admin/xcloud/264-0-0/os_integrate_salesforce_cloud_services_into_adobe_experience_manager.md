---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f91ba39934376386b28fd325b83848ecfd44f4c4b3014642a737c7e8b40acf6
title: Integrate Salesforce Cloud Services into Adobe Experience Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_integrate_salesforce_cloud_services_into_adobe_experience_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_integrate_salesforce_cloud_services_into_adobe_experience_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49c9d019dd0e70d2f73cfaa6344c8a631839aefc1f6cd978c595ee23156cdb3d
description: For the managed package runtime, create a Salesforce connection in Adobe Experience Manager (AEM). The connection setup isn’t part of the Vlocity package.
products:
  - Omnistudio
release: "264"
---
# Integrate Salesforce Cloud Services into Adobe Experience Manager (Managed Package)

For the managed package runtime, create a Salesforce connection in Adobe Experience Manager (AEM). The connection setup isn’t part of the Vlocity package.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

- View AEM's Salesforce Cloud Connection documentation. See [Configuring AEM to integrate with Salesforce](https://experienceleague.adobe.com/docs/experience-manager-65/administering/integration/salesforce.html?lang=en#exporting-aem-users-as-salesforce-leads) (AEM documentation).
- Create your Connected App. See [Create a Connected App for OmniOut (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_connected_app_for_omniout.htm&release=264.0.0&type=5 "For the managed package runtime, enable the external connection to interact with Salesforce by configuring a Connected App in Salesforce. Create a Connected App to make external calls from OmniOut. Connected Apps provide OmniOut with an access token that enables proxies and login authentication to work.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note This is an example of how you can set up connectivity with Salesforce from AEM. Depending on your overall architecture and security checks, it may not fit a production setup. It is recommended that you do an architecture review before using this setup in production.

1. Open your AEM instance and click the main logo in the upper left corner.
2. Click the **Tools** icon, and select **Deployment**.
3. Select the Cloud Services card and scroll down to the Salesforce section. Click **Show Configurations**.
4. Click the **\[+\]** link next to Available Configurations and enter the necessary information and click **Create**.
    
    A new page and window open for the Cloud Services Configuration.
5. To create consistency across platforms, enter the name of the Connected App that you created in Salesforce into the Title and Name fields of the AEM Configuration window. Leave the window open.
6. Navigate back to the Connected App page in Salesforce.
7. In Callback URL, enter the AEM URL with Administrator Access: `http://localhost:4502/etc/cloudservices/salesforce/testsalesforceconnect.html` where testsalesforceconnect is the title of your Cloud Services connection.
8. Navigate back to the Connected App page and paste the URL into the Callback URL field.
9. Click Save.
10. From the Connected App record page, copy the Consumer Key.
11. Return to the AEM window and paste the Consumer Key into the Customer Key field.
12. From the Connected App record page, copy the Consumer Secret.
13. Return to the AEM window and paste the Consumer Secret into the Customer Secret field.
14. Click **Connect to Salesforce**.
    
    The login screen for Salesforce opens.
15. Log in to the appropriate org and click **Allow**. A window appears indicating that the connection was successful. If you receive an error, wait 10 minutes and attempt to connect again.
16. To save the settings, click **Ok**.

What’s next: [Deploy OmniOut to Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_omniout_to_adobe_experience_manager.htm&release=264.0.0&type=5 "For the managed package runtime, add your AEM credentials to OmniOut and deploy it to your AEM server. The deployment adds a Vlocity LWC OmniOut component to AEM. The Vlocity LWC OmniOut component allows you to add your Omniscripts to an AEM page.").