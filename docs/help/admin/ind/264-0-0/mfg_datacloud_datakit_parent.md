---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 893585a41d1d14ba8307dcdd148c5029fa40889e6a88fc13a326ca510135bed6
title: Manufacturing Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datakit_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datakit_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99cba9b186729923769ae71919017374527868db31d9d8ecee22fef998f1ff76
description: Get your Data 360 implementation up and running by installing the predefined Manufacturing data kit. A data kit packages Data 360 components, such as data streams and calculated insights, and helps you deploy the components in your org. The Manufacturing data kit contains predefined calculated insights and data streams that help you manage asset, customer, and back-office data in Data 360. Install the data kit in your org, deploy the data streams, and activate the calculated insights.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Data Kit

Get your Data 360 implementation up and running by installing the predefined Manufacturing data kit. A data kit packages Data 360 components, such as data streams and calculated insights, and helps you deploy the components in your org. The Manufacturing data kit contains predefined calculated insights and data streams that help you manage asset, customer, and back-office data in Data 360. Install the data kit in your org, deploy the data streams, and activate the calculated insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Install the Manufacturing Data Kit](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datakit_install.htm&release=264.0.0&type=5)**  
    To start using the predefined data streams and calculated insights that come with the Manufacturing data kit in your org, install the Manufacturing Data Kit package
- **[Deploy the Data Streams From the Manufacturing Data Kit](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datakit_deploy_datastreams.htm&release=264.0.0&type=5)**  
    Create a data stream to connect your Salesforce org to Data 360. These data streams collect data from Manufacturing Cloud and store them in Data 360. Deploy the data streams that you need from the Manufacturing data kit. You can run calculated insights and create segmentations and transformations, by using the data from Manufacturing Cloud that’s stored in Data 360.
- **[Activate Calculated Insights from the Manufacturing Data Kit](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datakit_activate_ci.htm&release=264.0.0&type=5)**  
    To use the calculated insights that come with the Manufacturing data kit, create and activate the calculated insights from the installed data kit in Data 360. A calculated insight is a multidimensional metric that you can analyze and use to build segments.
- **[Manufacturing Cloud Data Streams](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datakit_datastreams.htm&release=264.0.0&type=5)**  
    Data streams map data model objects in Data 360 to objects in your Salesforce org. The Manufacturing data kit contains predefined data streams for data model objects on asset, customer, sales, service, and other manufacturing business data. The fields on the data model objects are mapped to the corresponding fields on the source objects in Manufacturing Cloud. You can map other fields as required, or delete the mappings that you don’t use.
- **[Manufacturing Cloud Calculated Insights](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datakit_calculated_insights_parent.htm&release=264.0.0&type=5)**  
    Calculated insights are metrics created by using complex calculations that aggregate data based on numerous factors. The Manufacturing data kit contains predefined calculated insights that help sales and service managers analyze data related to asset revenue, customer revenue, and customer cases. Sales and service managers can use these calculated insights to elevate service operations, focus on high revenue-generating assets, and optimize scheduled maintenance of assets. The insights are created based on the digital state in Data 360 and are automatically recalculated when the base data changes.
- **[Create Your Own Manufacturing Data Kit](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datakit_create.htm&release=264.0.0&type=5)**  
    Create your own data kit to test your configurations in a development org or if the predefined Manufacturing data kit doesn’t meet your needs. For example, create a data kit and add data streams that map custom objects in Manufacturing Cloud. Or, add calculated insights that aggregate metrics that your company uses in its operations.