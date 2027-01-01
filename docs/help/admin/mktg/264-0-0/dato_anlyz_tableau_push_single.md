---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a4a115fc5c49eaeba709a701f6f84e5d5824040e3be8c86d477bf46ec1e9b23
title: Push a Single View from Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_anlyz_tableau_push_single.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_anlyz_tableau_push_single.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9df8e57f17cfb5fe073621e2872406314b79421ef3cf5327ec2bd86ed3a9439
description: Integrate Marketing Cloud Intelligence with Tableau by pushing a single view. During the process, you create a Tableau view, a Tableau feed, run the data source, and then visualize your data in Tableau Online.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Push a Single View from Marketing Cloud Intelligence

Integrate Marketing Cloud Intelligence with Tableau by pushing a single view. During the process, you create a Tableau view, a Tableau feed, run the data source, and then visualize your data in Tableau Online.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35851e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35851e38 ">To push a single view from Marketing Cloud Intelligence:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35851e38 ">Admin or Power User</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Tableau views are limited to 5 million rows in a single execution.

1. Go to **Analyze & Act**.
2. Select **Tableau Data Connection**.
3. Create a Tableau view.
4. In the Tableau Views section, click the blue plus icon.
    
    ![Tableau Views panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/analyze/anlyz_tableau_views.png)
5. On the Create New View page, enter these details:
    1. Name the report.
    2. For Export Format, the default is Tableau, and it’s recommended to leave as is.
    3. Select the number of days after which reports are deleted. For example, if you enter 30, after 30 days all reports are deleted from Marketing Cloud Intelligence. By default, the number of days is 180, which is also the maximum number of days you can save history.
    4. Select the time period from which you want to retrieve data.
    5. Select the measurements that you want to include in the report.
    6. Select the dimensions that you want to include in the report.
    7. To add a filter, click **Add Filters**.
    8. Save and run your report.
6. Create a Tableau feed:
    1. Click **Create New Tableau Feed**.
    2. Enter the data source name.
    3. In the Views List, select the Tableau view that you created.
    4. To send the view to Tableau Server or Tableau Online, select **Send to Tableau Server/Online**. If you select this option, enter the delivery setup information and click **Next**.
    5. If you aren’t sending to Tableau Server or Online, click **Create**.
7. Define the delivery setup:
    1. If you want to use a private access token instead of a username and password, enable Private Access Token, and enter the token name and secret. A token is especially useful for customers who use SSO, Active Directory, or LDAP authentication. For more information see [Personal Access Tokens](https://help.tableau.com/current/server/en-us/security_personal_access_tokens.htm).
        
        ![Create a new tableau feed private token](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/analyze/anlyz_tableau_private_token.png)
    2. If you don’t want to use a token, enter your Tableau username and password.
    3. Enter your server URL and site name. The server URL includes everything from https to tableau.com, for example, `https://10ax.online.tableau.com`. The site name is after site/, for example, `datoramademo`.
        
        ![Showing tableau site url in browser url field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/analyze/anlyz_tableau_site_url.png)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
        
        Note If the URL doesn’t include a site name or if there’s a #, it’s the default site, so enter Default.
        
        After entering the server and site information, the Tableau Project and Data Source fields are generated.
    4. To create a new data source in Tableau, select **Publish a New Data Source**.
    5. From the Frequency dropdown, select how often you want the data to be published.
    6. Save your work. The data feed is created and appears as a new tile on the Tableau Data Connection page.
        
        ![New tableau view showing created data feed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/analyze/anlyz_tableau_new_view.png)
8. Run the data source:
    1. On the Tableau Data Connection page, select the tile.
    2. Click **Options**, and then select **Run Now**. After the source runs successfully, a Success status appears. If the job fails, a Failed status appears.
    3. To view all jobs, go to **Execution History**.
9. Visualize your data in Tableau Online:
    
    ![Tableau Online single report flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/analyze/anlyz_tableau_single_report_flow.png)