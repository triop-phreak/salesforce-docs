---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79dfedfa82c7bebdd51c92f882927ab4effa6d653918466b4d9c7b209c920b98
title: Change the Data Category Path Shown in Your Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_site_dc_path.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_site_dc_path.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 548abfddf8b143f563afa1c868c267e2e955e4a5a892fc0b7b73a1bcbf0ab154
description: Use Salesforce Workbench to edit the default data category path customers see when they’re browsing your Service Catalog site.
products:
  - Service Cloud
release: "264"
---
# Change the Data Category Path Shown in Your Site

Use Salesforce Workbench to edit the default data category path customers see when they’re browsing your Service Catalog site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d192552e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d192552e55 ">To build and configure Service Catalog site pages and components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d192552e55 ">Permissions and licenses associated with the LWR Service Catalog Site
              Builder</td>

          </tr>
        </tbody>
      </table>

With the Data Category Path component placed in the header of your site, customers see the site page hierarchy as they browse the catalog and request items. For example, in the category path **Account Services > Billing**, customers can easily go back to any of the pages listed in the path by clicking the page name.

However, the parent category is set to Help by default. So, from the example, the category path is **Help > Account Services > Billing**. To change the Help category name you must use Salesforce Workbench.

1. From Salesforce Workbench, on the QUERIES tab, enter this query where `‘...’` is your Service Catalog community name. Find your Service Catalog community name in **Setup > All Sites**.
    
    ```
    SELECT Id, NetworkId, Network.name, DataCategoryName, DataCategoryGroupName, Label, Description FROM NetworkDataCategory WHERE Network.Name='LWR Service Catalog Site'
    ```
2. Review the query output and copy the listed Id and NeworkID of the rows from the blank DataCategoryName and DataCategoryGroupName columns.
    
    ![Data categories id](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/service_catalog/svc_site_dc_path_query.png)
3. From the UTILITIES tab, under REST EXPLORER, select **PATCH**.
4. From the Endpoint field, enter this query.
    
    ```
    /services/data/v60.0/connect/communities/${communityId}/network-data-category/${networkDataCategoryId}
    ```
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)
    
    Tip Always check that you have the correct Salesforce API version.
5. Make these edits to the query.
    
    1. Replace `${communityId}` with your copied ID.
    2. Replace `${networkDataCategoryId}` with your copied NetworkID
    3. Affix ?label={} to the end of the query where {} contains the new parent category name, such as in this example.
        
        `?label=Products and Services`
    4. In the Payload field, enter {}.
    
    Here’s the new query following from the example.
    
    ```
    /services/data/v61.0/connect/communities/0DBOG0000001bo84AA/network-data-category/0DBOG0000001bo84AA?label=Products and Services
    ```
6. Confirm your updates in your published and activated Service Catalog site. Don’t confirm in Experience Builder.
    
    **Products and Services > Account Services > Billing**

Next, proceed to [Launching Your Service Catalog Site](https://help.salesforce.com/s/articleView?id=service.svc_site_launch.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help_: Create a Data Cateogry Group](https://help.salesforce.com/s/articleView?language=en_US&id=sf.svc_dc.htm&type=5)
- [_Salesforce Help_: Work With Data Categories](https://help.salesforce.com/s/articleView?id=service.category_whatis.htm&type=5&language=en_US)