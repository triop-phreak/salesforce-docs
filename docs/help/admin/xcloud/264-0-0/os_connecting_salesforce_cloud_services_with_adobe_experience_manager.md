---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df5beb32522d109dbaf94711af0203007c3f56a6aac8c48e31c949281b6cf1db
title: Connecting Salesforce Cloud Services with Adobe Experience Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_connecting_salesforce_cloud_services_with_adobe_experience_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_connecting_salesforce_cloud_services_with_adobe_experience_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d65f9e3b811286d938e16129ea905d266b7f20e288800ddc35e60e7a93f73b7
description: For the managed package runtime, after setting up and configuring Adobe Experience Manager to use with Omniscript, connect AEM to Salesforce.
products:
  - Omnistudio
release: "264"
---
# Connecting Salesforce Cloud Services with Adobe Experience Manager (Managed Package)

For the managed package runtime, after setting up and configuring Adobe Experience Manager to use with Omniscript, connect AEM to Salesforce.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The steps on this page outline how to connect Salesforce and AEM. The connection setup is not part of the Vlocity package. For more information on connecting Salesforce to AEM, see [Integrating with Salesforce](https://helpx.adobe.com/experience-manager/6-4/sites/administering/using/salesforce.html).

1. Log into your Salesforce org and [create your Connected App](https://developer.salesforce.com/page/Connected_Apps). In the API section, check **Enable OAuth Settings**, and add **Full access(full)**, and **Perform request on your behalf at any time (refresh\_token, offline\_access)** to your Selected OAuth Scopes.
2. Enter a Contact Email, and leave the tab open.
3. After creating app, it can take up to ten minutes to take effect. Click **Manage** to set up connection policies. Once the page loads, click **Edit Policies**.
4. Ensure that the **Refresh Token Policy** is set to **Refresh token is valid until revoked** and under Session Policies the Timeout value is set to **\--None–**. You need the Consumer key and Consumer secret for step 6 of this process.
5. Open your AEM instance and click the main logo in the top left corner.
6. Click the **Tools** icon, and select **Deployment**.
7. Select the Cloud Services card and scroll down to the Salesforce section. Click **Show Configurations**.
8. Click the **\[+\]** link located to the right of Available Configurations and enter the necessary information and click **Create**. This opens a new page and modal for the **Cloud Services Configuration**.
9. To create consistency across platforms, enter the name of the Connected App that you created in Salesforce into the **Title** and **Name** fields of the AEM Configuration modal. Leave the modal open.
10. Navigate back to the **Connected App** page in Salesforce.
11. In **Callback URL**, enter the AEM URL that has Administrator Access: `http://localhost:4502/etc/cloudservices/salesforce/testsalesforceconnect.html` where **testsalesforceconnect** is the title of your Cloud Services connection.
12. Navigate back to the Connected App page and paste the URL into the **Callback URL** field.
13. Click Save.
14. From the Connected App record page, copy the Consumer Key.
15. Return to the AEM modal and paste the **Consumer Key** into the **Customer Key** field.
16. From the Connected App record page, copy the Consumer Secret.
17. Return to the AEM modal and paste the **Consumer Secret** into the **Customer Secret** field.
18. Click **Connect to Salesforce**. This brings you to a login screen for Salesforce. Log in to the appropriate org and click **Allow**. A modal window will pop up indicating that the connection was successful. If you receive an error, wait 10 minutes and attempt to connect again.
19. Click **Ok** to save the settings.
20. Applying the configuration to your website:
    1. In AEM, navigate to your site home page and click the site where you want to add the Salesforce connection.
    2. In the toolbar that appears at the top of the page, click **View Properties**.
    3. From the site properties page, click the **Cloud Services** tab.
    4. Click **Add Configuration**, and select **Salesforce**.
    5. Click on **Configuration Reference**, and select the configuration that is titled the same as your **Connected App**.
    6. Click **Save**.