---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a574319cc94cf453629ef01b28e8231bcd7dd2c6178791bcffa91cbfc0ec360d
title: Create Ad Servers and Ad Server Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_server_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_server_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c0956c501673fca667e4fe592e5119bfcf87671eadde5682506d69d0811ee5f
description: Specify the details of the external ad servers that your company uses to serve ads to your customers across your media properties. Associate users of your Salesforce instance such as media planners and sales reps with the ad servers that they have access to.
products:
  - Media
release: "264"
---
# Create Ad Servers and Ad Server Users

Specify the details of the external ad servers that your company uses to serve ads to your customers across your media properties. Associate users of your Salesforce instance such as media planners and sales reps with the ad servers that they have access to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16916e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16916e62 ">To create ad servers and ad server users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16916e62 ">Media Cloud Designer permission set</td>

          </tr>
        </tbody>
      </table>

## Create Ad Servers

Here are some of the key aspects of the external ad server that you can specify in Salesforce:

 
| Attribute | Action |
| --- | --- |
| Ad server's name and application name | Enter the name of your company's ad server instance and optionally provide an application name if you want to distinguish between instances such as sandbox or production. |
| Ad server's company | Enter the name of the service provider for the ad server instance. |
| Ad server's network ID and named credential | Enter the remote site URL of your company's external ad server and the label of the named credential that the admin created to connect the company's Salesforce instance with the external ad server instance. |
| Ad server's supported ad types | Select the types of ads that the external ad server can serve on your media properties. |
| Ad server's custom properties | Enter information that's required by your external ad server instance but isn't stored in a standard object or field. You can enter information in a JSON format or as text. For example, if your company's ad server is a Google Ad Manager instance, then you can store information about your company's AdSense account. |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip If you can't find the ad types that the external ad server servers to your customers, ask your admin to add the ad types as picklist values in the Allowed Ad Priority Types field of the Ad Server object.

1. From the App Launcher, find and select **Ad Servers**.
2. Click **New**.
3. Enter that details of your company's external ad server instance.
4. Save your changes.

## Assign Users to Ad Servers

Here's the key information that you can specify in Salesforce about the users who have access to your company's external ad server instance.

 
| Attribute | Action |
| --- | --- |
| User's external ad server details | Enter the user's username and unique identifier in the external ad server instance. |
| User's external ad server properties | Enter information about various attributes that are unique to the user in the external ad server instance such as the user's linked accounts. |
| User's role in the external ad server | Select the role of the user in the external ad server. |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip If you can't find the role types that represent the tasks that users perform in your company's external ad server instance, ask your admin to add the ad types as picklist values in the User Type field of the Ad Server User object.

1. Navigate to the ad server that you want to assign users for.
2. Click **Related**.
3. On the Ad Server Users related list, click **New**.
4. Select the user who you want to assign to the ad server and enter the other details about the user's access to the ad server.
5. Save your changes.