---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27a65d719276b15641ebad03d9bf6fe67150860f61264773f8d0e012b5ce1c76
title: Set Up Access to Pull Data 360 Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_connect_cdp_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_connect_cdp_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8558c469f16225055c91c4b5a7ea1debc8148219e3243e33c42220df324a3241
description: Before you can pull in data from Data 360 into Marketing Cloud Intelligence, authenticate access between the apps.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set Up Access to Pull Data 360 Data

Before you can pull in data from Data 360 into Marketing Cloud Intelligence, authenticate access between the apps.

If you’ve already installed the Data 360 connector, uninstall it before setting up access.

If you encounter issues or have questions, contact Salesforce Customer Support.

1. Log in to Data 360 as an admin user.
2. Select **Setup**, and then click **OAuth custom scopes**.
3. Create a custom scope, and name it cdpquery.
    
    See [Create an OAuth Custom Scope](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_customscopes_create.htm&language=en_US).
4. Create another custom scope, and name it cdpprofile.
5. In your web browser, open a new tab and paste the following link and run it.
    
    We recommend using Chrome for this flow.
    
    https://login.salesforce.com/services/oauth2/authorize?response\_type=token&client\_id=3MVG9I9urWjeUW07NtG9.RZ69S667zjmUZ9rVwRmD5phDL6\_IqWEKefBKjIqyehX2cccREDTaF3DqkuxsH8pp&redirect\_uri=http://localhost
6. Log in if prompted, and then click **Allow**.
    
    Ignore the message notifying you that the site can’t be reached.
7. Close the tab, and open the Salesforce Setup page.
8. Search for **OAuth and OpenID Connect Settings**.
9. Turn on the following settings.
    - **Allow OAuth Username-Password Flows**
    - **Allow OAuth User-Agent Flows**
    - **Allow Authorization Code and Credentials Flows**
10. Search for and open **Connected Apps OAuth Usage**.
    
    The Datorama connected app opens. Datorama is now called Marketing Cloud Intelligence, but in this flow the app appears as Datorama.
    
    ![data\_cloud\_dat\_app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_data_cloud_connected_app.png)
11. To install the app, click **Install** and follow the guided steps.
    
    Complete the installation before continuing. If the installation fails, a previously connected Datorama app might exist in your org. To fix this, delete the existing connected app and repeat the authorization and installation steps.
12. Return to the **Connected Apps OAuth Usage** page, click **Edit Policies**, and change **IP Relaxation** to **Relax IP Restrictions**.
13. Click **Manage OAuth Custom Scope** and ensure that both **cdpprofile** and **cdpquery** are selected.
14. Click **Save**.
    
    You can now create a data stream with Data 360 using either TotalConnect or the Marketing Cloud Customer Data connector.