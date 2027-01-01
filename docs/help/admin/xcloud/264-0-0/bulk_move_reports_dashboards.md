---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8d7f98f5ff504c6d5ae66fcd97b78f0152037412aa721abb16eebb95dd35777
title: Bulk Move Reports or Dashboards with Metadata API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/bulk_move_reports_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.bulk_move_reports_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f5dbb5a497b76629419d780de93556b3f01af0592690c00d5b88ecffb8b9931
description: You can move reports or dashboards between folders and subfolders in Lightning Experience. If you want to move reports or dashboards in bulk, use Metadata API.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Bulk Move Reports or Dashboards with Metadata API

You can move reports or dashboards between folders and subfolders in Lightning Experience. If you want to move reports or dashboards in bulk, use Metadata API.

For example, the Some Old Deprecated Folder folder contains two reports: My Accounts Report and My Opty Report. You want to move My Accounts Report to a new folder called Accounts and My Opty Report to the new Opportunities folder.

![reportlist1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/move01.png)

This example uses Reports and Dashboards REST API to get the details of the reports that you want to move and Metadata API to move the reports. (The same process works for dashboards.) You can use Postman or cURL to call Reports and Dashboards REST API. You can use Salesforce Extensions for Visual Studio Code or Salesforce CLI to execute Metadata API. You can follow a similar process using the force.com ANT migration tool.

1. Get a list of your reports using the Reports and Dashboards REST API [report resource PATCH method](https://developer.salesforce.com/docs/atlas.en-us.api_analytics.meta/api_analytics/analytics_api_report_list_resource.htm).
2. Search the list to get the developer names of the reports you want to move and the ID of the folder they are in.
3. Use the folder ID to obtain the folder’s developer name with the [folder operation GET method](https://developer.salesforce.com/docs/atlas.en-us.api_analytics.meta/api_analytics/analytics_api_folders_ops.htm).
4. Create a `package.xml` manifest using the folder and file developer names as members.
    
    ```
    <?xml version="1.0" encoding="UTF-8"?> 
    <Package xmlns="http://soap.sforce.com/2006/04/metadata"> 
        <types> 
            <name>Report</name> 
            <members>Some_Old_Deprecated_Folder/My_Accounts_Report_eQ</members> 
            <members>Some_Old_Deprecated_Folder/My_Opty_Report_CO</members> 
        </types> <version>43.0</version> 
    </Package>
    ```
5. Retrieve a package that contains the reports using the Metadata API `retrieve()` call.
6. Unzip the package.
    
    ![reportlst2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/move03.png)
7. In the unzipped package, create the new folder and file structure.
    
    ![reportlist4](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/move04.png)
8. In the `package.xml` file manifest, change the folder structure to match the changes that you made in the unzipped package.
    
    ```
    <?xml version="1.0" encoding="UTF-8"?>
    <Package xmlns="http://soap.sforce.com/2006/04/metadata">
       <types>
           <members>Accounts/My_Accounts_Report_eQ</members>
           <members>Opportunities/My_Opty_Report_CO</members>
           <name>Report</name>
       </types>
       <version>43.0</version>
    </Package>
    ```
9. Create the new folders in Lightning Experience.
    
    ![reportlist5](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/move05.png)
10. Create the package for deployment.
    
    This command creates a ZIP file from the contents of the unzipped package directory called unpackaged.
    
    ```
    zip -r move_reports.zip unpackaged/
    ```
11. Deploy the package that contains the moved reports using the Metadata API `deploy()` call.

The move is complete. Some Old Deprecated Folder is empty, and you can delete it in the UI.

#### See Also

- [_Deploying and Retrieving Metadata (Metadata API Developer Guide)_](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based.htm)