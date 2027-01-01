---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f44d3e62382aee35e1d7d6a2b909f75c19d995784cc64f9db72acf3b1a4ed6d2
title: Push Multiple Views from Marketing Cloud Intelligence to Tableau
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_anlyz_tableau_push_multi.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_anlyz_tableau_push_multi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4999168645aec011aef3289fbb56bca588a5fb60adc74e9c7026ada87c1a36f7
description: When you push multiple views, you match the values between the views in Tableau Desktop. You can then publish to Tableau Server or Online.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Push Multiple Views from Marketing Cloud Intelligence to Tableau

When you push multiple views, you match the values between the views in Tableau Desktop. You can then publish to Tableau Server or Online.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11770e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11770e38 ">To push multiple views from Marketing Cloud Intelligence:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11770e38 ">Admin or Power User</td>

          </tr>
        </tbody>
      </table>

1. Go to **Analyze & Act**.
2. Select **Tableau Data Connection**.
3. On the **Create New View** page, enter these details:
    1. Name the report.
    2. For Export Format, the default is Tableau, and it’s recommended to leave as is.
    3. Select the number of days after which reports are deleted. For example, if you enter 30, after 30 days all reports are deleted from Marketing Cloud Intelligence. By default, the number of days is 180, which is also the maximum number of days you can save history.
    4. Select the time period from which you want to retrieve data.
    5. Select the measurements that you want to include in the report.
    6. Select the dimensions that you want to include in the report.
    7. To add a filter, click **Add Filters**.
    8. Save and run your report.
4. Click **Create New Tableau Feed**.
    1. Enter the data source name.
    2. In the Views List, select the Tableau views that you created.
    3. Click **Create New View** to create a view directly from here.
    4. To send the view to Tableau Server or Tableau Online, select **Send to Tableau Server/Online**. You will need to define delivery setup details at a later time in the process.
    5. Click **Create**. The system builds a hyper file containing all your grouped views.
5. To download the hyper file, click Download File.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note It’s highly recommended that you download the hyper file at this point because you need it to open the views in Tableau Desktop. You can also download it at a later time.
6. Open the hyper file. You’re redirected to **Tableau Desktop** to set up your tables.
7. Set up your tables in Tableau:
    1. Drag your tables to the Tableau desktop.
    2. Create a join between the tables by selecting fields that have matching values between them.
        
        ![Joining Tableau tables](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/analyze/anlyz_tableau_book1.png)
    3. On the Server tab, select Publish Data Source.
        
        ![Server tab, publish data source](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/analyze/anlyz_tableau_publish_data_source.png)
    4. After the file is uploaded to the server, authenticate with your Tableau credentials.
    5. Name your data source.
    6. Click **Publish**. When you see the Publishing Complete message, you can set up automatic data refresh from Marketing Cloud Intelligence to Tableau.
    7. Click **Done**, and then go back to Marketing Cloud Intelligence.
8. Define the delivery setup.
    1. In Marketing Cloud Intelligence, click **Next**.
    2. To use a private access token instead of a username and password, enable **Private Access Token**, and enter the token name and secret. A token is especially useful for customers who use SSO, Active Directory, or LDAP authentication. For more information see [Personal Access Tokens](https://help.tableau.com/current/server/en-us/security_personal_access_tokens.htm).
    3. If you don’t want to use a token, enter your Tableau username and password.
    4. Enter your server URL and site name. The server URL includes everything from https to tableau.com, for example, `https://10ax.online.tableau.com`. The site name is after site/, for example, `datoramademo`.
        
        ![Find the server url and site name from browser url field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/analyze/anlyz_tableau_site_url.png)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
        
        Note If the URL doesn’t include a site name or if there’s a #, it’s the default site, so enter **Default**.
        
        After entering the server and site information, the Tableau Project Name is generated.
9. Select the data source that you just published.
10. Save your work.