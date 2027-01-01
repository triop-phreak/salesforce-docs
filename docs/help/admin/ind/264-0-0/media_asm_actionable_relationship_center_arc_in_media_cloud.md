---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c439cde06cf18df0010c3cfe32550801509a7b34e7e777b650d6894ef37202a8
title: Deploy Relationship Graphs for Media Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_actionable_relationship_center_arc_in_media_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_actionable_relationship_center_arc_in_media_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5879f3b38a9d4451fdd2ffdd0011f9eef82cfa2c3339511a6342f8e51d31b35c
description: Use Actionable Relationship Center (ARC) to view the relationships among people and businesses in an interactive graph. Advertising Sales Management provides some templates that you can customize to suit your business needs.
products:
  - Media
release: "264"
---
# Deploy Relationship Graphs for Media Cloud

Use Actionable Relationship Center (ARC) to view the relationships among people and businesses in an interactive graph. Advertising Sales Management provides some templates that you can customize to suit your business needs.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS AND USER PERMISSIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |

Before you begin, learn more about the capabilities of ARC in [Actionable Relationship Center (ARC)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_overview.htm&type=5&language=en_US).

## Relationship Graphs Included with Advertising Sales Management

- Advertiser Graph: Available for all Advertiser accounts, and lists the Brand and Agent accounts linked with the Advertiser account.
- Agent Graph: Available for all Agent accounts, and lists the Advertiser and Brand accounts linked with the Agent account.
- Brand Graph: Available for all Brand accounts, and lists the Advertiser and Agent accounts linked with the Brand account.

## Download and Deploy Relationship Graphs

Salesforce recommends that you use the Salesforce CLI tool to deploy the ARC template in your org.

1. Download the [Advertising Sales Management Summer '24 Actionable Relationship Center Relationship Graphs](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001O2sv/6Enz1Pg_Mqsj.VxSlHUaTr7IYa3tbfKvJeUHyOEe1.4) file.
2. Download and install the Salesforce CLI. See [Install Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.248.0.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm).
3. Open a Terminal window, and enter this command:
    
    ```
    sf org login web
    ```
4. Log in to Salesforce using your org credentials.
5. Deploy the relationship graph that you downloaded earlier by entering this command in a Terminal window:
    
    ```
    sf project deploy start --metadata-dir <Path to zip file> -o <Username> --single-package
    ```

After the command completes, a list of the relationship graphs that were deployed to your org is displayed.

For more information about Salesforce CLI, refer to these resources:

- [Salesforce CLI Setup Guide](https://developer.salesforce.com/docs/atlas.en-us.250.0.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm)
- [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_top.htm)

## Set Up Relationship Graphs

Relationship graphs use the tabs, icons, and compact layouts of the objects included in the graph. Before you use a relationship graph follow these setup instructions:

## Create Tabs for Party and Party Relationship Objects

Relationship graphs include tabs and icons. Create the tabs and set the appropriate icons for the party and party relationship objects.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From Setup, in the Quick Find box, enter Tabs and then select **Tabs**.
2. Create a custom object tab, and select **Party**.
3. Select an icon style, and assign the tab to the required user profiles.
4. Save your changes.
5. Create a custom object tab, and select **Party Relationship**.
6. Select an icon style, and assign the tab to the required user profiles.
7. Save your changes.

## Create Compact Layouts for Party and Party Relationship Objects

Relationship graphs require compact layouts. Create the layouts for the party and party relationship objects.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in Lightning Experience |
| Available in all Editions |

1. From Setup, in the Quick Find box, enter Object Manager and then select **Object Manager**.
2. Find and select **Party**.
3. Select **Compact Layout**.
    
    If there is a System Default, assign it to your profile. If not, create a Compact Layout and then assign it to your profile.

The relationship graph and the compact layout are added to the account FlexiPage.

## View Relationship Graphs on Your Account Page

Edit the page layout to show relationship graphs on your account page.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From Setup, select **Edit Page**.
    
    The Lightning App Builder opens.
2. Go to the Account Relations tab.
3. From the left pane, drag ARC Relationship Graph into the tab.
4. In the right pane, in Graph Name, enter the appropriate relationship graph.
    
    The table lists the ARC graphs for each account type.
    
    | Account Type | Graph Name |
    | --- | --- |
    | Advertiser | Advertiser Graph |
    | Agent | Agent Graph |
    | Brand | Brand Graph |
5. Save your changes.

The ARC relationship graph is now shown on the account page under Account Relations.