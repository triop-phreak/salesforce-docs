---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4a5c7b12ee3afd321c8042b013993c245414693ca850e0e34c25d53ab6d4af8
title: Create a Source Data Extension in Marketing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_etl_marketing_cloud_source_data_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_marketing_cloud_source_data_extension.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 554799d8dab2dbc0103ce9adaf08502bd6ba204e47a5f28ce58b5e1e09835dfd
description: In CSV export files from Marketing Cloud Engagement data extensions into Marketing Cloud Personalization using ETL data feeds.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Create a Source Data Extension in Marketing Cloud

In CSV export files from Marketing Cloud Engagement data extensions into Marketing Cloud Personalization using ETL data feeds.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91036e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91036e38 ">To create a target data extension:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91036e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

1. From the main navigation in Marketing Cloud Engagement, select **Audience Builder** | **Contact Builder**.
2. Click **Data Extensions**.
3. Click **Create**.
4. Complete the values in the **Properties** section.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25.34722222222222%">
              <col style="width:74.65277777777779%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d91036e112">
                  <p style="margin-bottom:0;">Value</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d91036e118">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d91036e112 ">Creation Method</td>

                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d91036e118 ">
                  <strong class="uicontrol">Create from New</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d91036e112 ">Name</td>

                <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d91036e118 ">Enter a descriptive name for the
                  segment. To more easily identify the data extension in Contact
                  Builder, we recommend using a name that matches the segment.</td>

              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d91036e112 ">Description</td>

                <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d91036e118 ">Enter a description so you can more
                  easily identify the data extension in Contact Builder.</td>

              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d91036e112 ">Is Sendable</td>

                <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d91036e118 ">Select to make the data extension
                  available as the send source.</td>

              </tr>
              <tr class="">
                <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d91036e112 ">Is Testable</td>

                <td data-label="Setting" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d91036e118 ">Select to make the data extension
                  available for testing.</td>

              </tr>
            </tbody>
          </table>
5. Click **Next**.
6. For **Data Retention**, click **On** to set a data retention policy for the data extension.
7. To apply the data retention policy to any entities, select the **Apply To** option for them.
8. Define how long you want to retain data in the **Retention Period** section. For example, enter “6” in the number field and select “Months” as the time frame to enforce a six-month data retention policy.
9. Click **Next**.
10. Configure the columns you want to load.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note Column names must match field names specified in the ETL file requirements. Attributes must exist in the Personalization system and must be prepended with `attribute:`. To learn more, see [Available ETL Data Feeds](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_data_feed.htm&release=264.0.0&type=5 "Use these ETL data feeds for ETL integration.").
    
    The following example shows configuring an ETL data feed for user or subscriber data (see [User ETL Data Feed](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_user_data_feed.htm&release=264.0.0&type=5 "Use the User ETL data feed to update Unified Custom Profiles, and Unified Account Profiles if you have B2B Detect. Personalization stores user profiles for each anonymous and known user in the system.")). The first column is required, maps to an identity attribute, and is configured as the primary key. The remaining columns are mapped to other user attributes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note When defining data extension fields, don’t specify a value of `Date` for any attribute data types.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.50694444444444%">
              <col style="width:66.49305555555556%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d91036e277">Column
                  Name</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d91036e280">Settings</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Column Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d91036e277 ">
                  <code>attribute:sfmcContactKey</code>
                </td>

                <td data-label="Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d91036e280 ">
                  <ul>
                    <li><strong class="uicontrol">Name:</strong> attribute:sfmcContactKey</li>

                    <li><strong class="uicontrol">Data Type:</strong> Text</li>

                    <li><strong class="uicontrol">Length:</strong> 50</li>

                    <li><strong class="uicontrol">Primary Key: </strong>Selected</li>

                    <li><strong class="uicontrol">Nullable:</strong> Not selected</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Column Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d91036e277 ">
                  <code>attribute:name</code>
                </td>

                <td data-label="Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d91036e280 ">
                  <ul>
                    <li><strong class="uicontrol">Name:</strong> attribute:name</li>

                    <li><strong class="uicontrol">Data Type:</strong> Text</li>

                    <li><strong class="uicontrol">Length:</strong> 50</li>

                    <li><strong class="uicontrol">Primary Key:</strong> Not Selected</li>

                    <li><strong class="uicontrol">Nullable:</strong> Selected</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Column Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d91036e277 ">
                  <code>attribute:isLoggedIn</code>
                </td>

                <td data-label="Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d91036e280 ">
                  <ul>
                    <li><strong class="uicontrol">Name:</strong> attribute:isLoggedIn</li>

                    <li><strong class="uicontrol">Data Type:</strong> Text</li>

                    <li><strong class="uicontrol">Length:</strong> 50</li>

                    <li><strong class="uicontrol">Primary Key:</strong> Not Selected</li>

                    <li><strong class="uicontrol">Nullable:</strong> Selected</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Column Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d91036e277 ">
                  <code>attribute:firstVisitDate</code>
                </td>

                <td data-label="Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d91036e280 ">
                  <ul>
                    <li><strong class="uicontrol">Name:</strong> attribute:firstVisitDate</li>

                    <li><strong class="uicontrol">Data Type:</strong> Text</li>

                    <li><strong class="uicontrol">Length:</strong> 50</li>

                    <li><strong class="uicontrol">Primary Key:</strong> Not Selected</li>

                    <li><strong class="uicontrol">Nullable:</strong> Selected</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
11. Click **Create** and then **OK**.
12. Open the data extension and save the External Key. You need the external key when you set up data extracts in Automation Studio.