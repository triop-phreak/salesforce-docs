---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc8c9da36d653bdf2b4725a710bce278cc780a18b7e54708e837b6d879afb114
title: Publish Data Packs to Connected Orgs (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_publish_datapacks_to_connected_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_publish_datapacks_to_connected_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 854fe1205422ca79e0047e36eeb691ed77561c0c0d3a131d8ce911186a24d08b
description: For the managed package runtime, instead of managing data pack files manually, connect two orgs and publish data packs from the source org to a target that you configure as a Salesforce connected app. To connect two orgs and publish data packs from one to the other, you must create, authenticate, and configure the connected app.
products:
  - Omnistudio
release: "264"
---
# Publish Data Packs to Connected Orgs (Managed Package)

For the managed package runtime, instead of managing data pack files manually, connect two orgs and publish data packs from the source org to a target that you configure as a Salesforce connected app. To connect two orgs and publish data packs from one to the other, you must create, authenticate, and configure the connected app.

To permit a data pack to be published, you must enable

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

**Add to Library** and **Published** (on the final **Export** dialog) when you create it. When you publish a data pack, enabling **Download** is optional.

## Create a Connected App (Managed Package)

For the managed package runtime, to connect two orgs and publish data packs from one to the other, first create the app to connect the orgs.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From Setup, enter External Client Apps in the Quick Find box, then select **Settings** in the External Client App section.
2. Turn on **Allow creation of connected apps**, if it's off.
3. Click **New Connected App**.
4. Enter Salesforce as the connected app name.
5. Select **Enable OAuth Settings**.
6. Set the Callback URL to `https://login.salesforce.com`.
7. Configure **OAuth Scopes** settings as required.
8. Click **Save** and, when prompted, click **Continue**.
9. Leave this browser tab open so that you can continue configuring the app after you set up authentication.

## Set the Authentication Provider (Managed Package)

For the managed package runtime, after creating the app to connect the orgs, set the authentication provider.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. In a new tab, go to Setup.
2. Click **Security Controls** | **Manage authentication providers** | **New**.
3. Set the following options:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d285224e238-option" id="d285224e242">Provider Type</th><td style="vertical-align:top;" headers="d285224e238-desc d285224e242">Salesforce</td></tr><tr class=""><th style="vertical-align:top;" headers="d285224e238-option" id="d285224e251">Name</th><td style="vertical-align:top;" headers="d285224e238-desc d285224e251">Salesforce</td></tr><tr class=""><th style="vertical-align:top;" headers="d285224e238-option" id="d285224e260">URL Suffix</th><td style="vertical-align:top;" headers="d285224e238-desc d285224e260">Salesforce</td></tr><tr class=""><th style="vertical-align:top;" headers="d285224e238-option" id="d285224e269">Consumer Key and Secret</th><td style="vertical-align:top;" headers="d285224e238-desc d285224e269">Copy the Consumer Key and Secret from the connected app you created.</td></tr><tr class=""><th style="vertical-align:top;" headers="d285224e238-option" id="d285224e278">Default Scopes</th><td style="vertical-align:top;" headers="d285224e238-desc d285224e278">refresh_token full</td></tr></tbody></table>
4. Click **Automatically create a registration handler template**.
5. Set Execute Registration As to your user ID.
6. Click **Save**.
7. Copy the Callback URL at the bottom of the page to use in the configuration steps.

## Configure the Connected App (Managed Package)

For the managed package runtime, after you create the app and set the authentication provider, configure the app.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Return to the Connected App browser tab.
2. Click **Edit**.
3. Paste the Copied Callback URL into the Callback URL field and replace `https://login.salesforce.com`.
4. Open a new tab and go to **Setup**.
5. Click **Security Controls** | **Manage your named credentials** | **New**.
6. Set the following options:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d285224e409-option" id="d285224e413">Name and Label</th><td style="vertical-align:top;" headers="d285224e409-desc d285224e413">Specify a descriptive name for the target org, for example: Development Org.</td></tr><tr class=""><th style="vertical-align:top;" headers="d285224e409-option" id="d285224e422">URL</th><td style="vertical-align:top;" headers="d285224e409-desc d285224e422">Specify the base URL for the target org with its instance ID. For example, https://na30.salesforce.com.</td></tr><tr class=""><th style="vertical-align:top;" headers="d285224e409-option" id="d285224e431">Identity Type</th><td style="vertical-align:top;" headers="d285224e409-desc d285224e431">Named Principal</td></tr><tr class=""><th style="vertical-align:top;" headers="d285224e409-option" id="d285224e440">Authentication Protocol</th><td style="vertical-align:top;" headers="d285224e409-desc d285224e440">OAuth 2.0</td></tr><tr class=""><th style="vertical-align:top;" headers="d285224e409-option" id="d285224e449">Authentication Provider</th><td style="vertical-align:top;" headers="d285224e409-desc d285224e449">Salesforce</td></tr><tr class=""><th style="vertical-align:top;" headers="d285224e409-option" id="d285224e459">Start Authentication Flow on Save</th><td style="vertical-align:top;" headers="d285224e409-desc d285224e459">Selected</td></tr></tbody></table>
7. Click **Save**.
8. You’re redirected to a Salesforce login page. Log in to the target org.

## Add a Connected Org for Data Pack Deployment (Managed Package)

For the managed package runtime, add the target org to the list of installed orgs to which you can publish data packs.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Vlocity DataPacks tab.
2. Click the Installed tab.
3. From the Import From picklist, select **Manage Org Connections**.
4. Click **Add An Org** and specify the name of the target org.
5. Set Active to true.
6. If you’re running the Vlocity [unmanaged package](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/packaging_about_packages.htm), perform the following additional steps:
    1. From Setup, click **Develop**, then click **Custom Settings**, and then click **Vlocity Library Organization**.
    2. Click **Manage**, and then click **Edit** on the record that you created.
    3. In Vlocity Namespace, enter the namespace for the target org. This namespace must be different from the namespace for the source org.
        
        You can also go from one package to another, for example, from "vlocity\_ins" to "vlocity\_ins\_demo".