---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c429392528bfd21b953ecee9293a2c5cdda18ea88044ab704c2071f53c0ae586
title: Integrate Energy Applications to External Billing Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/integrate_energy_applications_to_external_billing_applications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.integrate_energy_applications_to_external_billing_applications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95b55f2b2257f69cbd5ab0680764263d223d49a53975be326436521b1777e7df
description: Connect your Energy & Utilities Contact Center Console application to external billing applications like Powercloud using the MuleSoft Direct for Energy & Utilities Cloud feature.
products:
  - Energy and Utilities
release: "264"
---
# Integrate Energy Applications to External Billing Applications

Connect your Energy & Utilities Contact Center Console application to external billing applications like Powercloud using the MuleSoft Direct for Energy & Utilities Cloud feature.

Before You Begin

- Ensure you have access to the [Anypoint Exchange](https://anypoint.mulesoft.com/exchange/).
- Ensure you have a MuleSoft Instance. This can be an existing MuleSoft license. You can optionally contact your account executive to find out more about the MuleSoft Starter product.
- Ensure you have [set up Contact Center Console](https://help.salesforce.com/s/articleView?id=ind.energy_t_get_started_with_energyutilities_contact_centerconsole_283385.htm&release=264.0.0&type=5 "Setting up Energy & Utilities Contact Center Console requires that you configure your Salesforce Org, download and deploy Console components, and configure permissions."), and have performed the post-deployment steps.
- To retrieve Energy Integrations apps from Anypoint Exchange, assign the EAndUCloudMuleSoftIntegrationPsl Permission Set License and EAndUCloudMuleSoftIntegration Permission Set to your system administrator.

This integration solution includes integration assets and APIs that can be used by Energy & Utility applications to connect with external systems and complete end-to-end business processes. For more information, see [Integration Solutions with MuleSoft Direct](https://help.salesforce.com/s/articleView?id=ind.industry_integration_solutions.htm&type=5&language=en_US).

For details on APIs currently supported by the Energy and Utilities Cloud, see [Energy and Utilities Cloud API Developer Guide](https://developer.salesforce.com/docs/industries/energy/overview).

1. [Enable Access to Industry APIs](https://help.salesforce.com/s/articleView?id=ind.access_industry_api.htm&type=5&language=en_US).
2. [Enable Access to Industry Integrations](https://help.salesforce.com/s/articleView?language=en_US&id=sf.access_integrations.htm&type=5)
    
    Follow the steps in the topic above to read and accept the terms and conditions for using Energy and Utilities Cloud Integrations assets to connect to MuleSoft Instances.
3. (Optional) [Reset the connection to your Mulesoft Instance](https://help.salesforce.com/s/articleView?id=ind.reset_mulesoft_instance_connection.htm&type=5&language=en_US)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note Your Salesforce org can integrate with only one Mulesoft instance at a time. If you want to register a new Mulesoft instance, or if there are any installation problems, you must reset the connection.
4. Add the VIPs to your org
    
    Download the VIPs from Salesforce Industries Process Library and export them to your target org using IDX workbench.
    
    1. Visit the [Energy and Utilities Cloud Integration API Suite repository](https://github.com/salesforce-industries-process-library/energy-utilities-cloud-integration-api-suite) in the Salesforce Industries Process Library.
    2. Download and install the VIP for MuleSoft Direct Integration DataPack (VIPs for EUC API Suite).
    3. Save the ZIP file on your local machine.
    4. Deploy the resources to your production or sandbox org.
5. [Connect your Mulesoft instance with the Energy and Utilities Contact Center Console](https://help.salesforce.com/s/articleView?id=ind.connect_to_mulesoft_instance.htm&type=5&language=en_US)
    
    Connect to your MuleSoft instance through your target org using your MuleSoft AnyPoint Platform login credentials. You can view the Energy and Utilities Cloud Integrations assets available for deployment after the Salesforce and MuleSoft instance is connected in **MuleSoft Direct** under **Available Integrations**.
6. Deploy an Energy Application in the Mulesoft Instance
    
    Enable the available Energy and Utilities Cloud Integrations assets to deploy them in your MuleSoft instance.
    
    1. From Setup, expand Integrations, and then expand MuleSoft.
    2. Click Mulesoft Direct.
    3. Under Available Integrations, select the energy asset energy-powercloud-impl, and click Enable.
    4. Select your Business Group and Environment where you want to enable the integration.
    5. Enter a unique Application Name for your MuleSoft instance.
    6. Click Enable and wait for the deployment process to complete.
    7. To verify that the deployment process is complete, log in to MuleSoft Runtime Manager. From the Applications menu, view the deployed app.
7. Add External Billing App Authentication
    
    Add the authentication details of your external billing app to the deployed energy application.
    
    1. Log in to MuleSoft Runtime Manager.
    2. From the Applications menu, open the deployed app.
    3. Click the Settings menu.
    4. Click the Properties tab.
    5. Create the authorization and applicationKey properties which you can use to add credentials of your external billing application.
    6. Click Apply Changes to redeploy your application.