---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdbe753f5b1cecefc39dee14d82a144fea9deadb741f3e623ecaef803a4527dc
title: Push Multiple Views from MDP to Tableau
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_anlyz_tableau_push_multi.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_anlyz_tableau_push_multi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a94c9e2d39e364281eb02b1feae07e4dbb7ebdfd9154e39cbcbd74d6594ffcd
description: When you push multiple views, you match the values between the views in Tableau Desktop. You can then publish to Tableau Server or Online.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Push Multiple Views from MDP to Tableau

When you push multiple views, you match the values between the views in Tableau Desktop. You can then publish to Tableau Server or Online.

1. Go to **Export**.
2. Select **Tableau Data Connection**.
3. Create a Tableau view.
4. On the **Create New View** page, enter these details:
    1. Name the report.
    2. For Export Format, the default is Tableau, and it’s recommended to leave as is.
    3. Select the number of days after which reports are deleted. For example, if you enter 30, after 30 days all reports are deleted from MDP. By default, the number of days is 180, which is also the maximum number of days you can save history.
    4. Select the time period from which you want to retrieve data.
    5. Select the measurements that you want to include in the report.
    6. Select the dimensions that you want to include in the report.
    7. To add a filter, click **Add Filters**.
    8. Save and run your report.
5. Click **Create New Tableau Feed**.
    1. Enter the data source name.
    2. In the Views List, select the Tableau views that you created.
    3. Click **Create New View** to create a view directly from here.
    4. To send the view to Tableau Server or Tableau Online, select **Send to Tableau Server/Online**. You will need to define delivery setup details at a later time in the process.
    5. Click **Create**. The system builds a hyper file containing all your grouped views.
6. To download the hyper file, click Download File.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)
    
    Note It’s highly recommended that you download the hyper file at this point because you need it to open the views in Tableau Desktop. You can also download it at a later time.
7. Open the hyper file. You’re redirected to **Tableau Desktop** to set up your tables.
8. Set up your tables in Tableau:
    1. Drag your tables to the Tableau desktop.
    2. Create a join between the tables by selecting fields that have matching values between them.
        
        ![Joining Tableau tables](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/anlyz_tableau_book1.png)
    3. On the Server tab, select Publish Data Source.
        
        ![Server tab, publish data source](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/anlyz_tableau_publish_data_source.png)
    4. After the file is uploaded to the server, authenticate with your Tableau credentials.
    5. Name your data source.
    6. Click **Publish**. When you see the Publishing Complete message, you can set up automatic data refresh from MDP to Tableau.
    7. Click **Done**, and then go back to MDP.
9. Define the delivery setup.
    1. In MDP, click **Next**.
    2. To use a private access token instead of a username and password, enable **Private Access Token**, and enter the token name and secret. A token is especially useful for customers who use SSO, Active Directory, or LDAP authentication. For more information see [Personal Access Tokens](https://help.tableau.com/current/server/en-us/security_personal_access_tokens.htm).
    3. If you don’t want to use a token, enter your Tableau username and password.
    4. Enter your server URL and site name. The server URL includes everything from https to tableau.com, for example, `https://10ax.online.tableau.com`. The site name is after site/, for example, `datoramademo`.
        
        ![Find the server url and site name from browser url field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/anlyz_tableau_site_url.png)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)
        
        Note If the URL doesn’t include a site name or if there’s a #, it’s the default site, so enter **Default**.
        
        After entering the server and site information, the Tableau Project Name is generated.
10. Select the data source that you just published.
11. Save your work.