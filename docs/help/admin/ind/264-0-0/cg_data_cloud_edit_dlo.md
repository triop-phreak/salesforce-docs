---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 614e2ca4f95adf81252e60984dd974f7813b03926577d93c3fdf3637c061c6ab
title: Edit Data Lake Objects for Consumer Goods Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_data_cloud_edit_dlo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_data_cloud_edit_dlo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58eb06073320c1d67d04bb0b9218f26e01a3cd2746f0b4daf49bab4e37091028
description: Data lake objects (DLOs) that store transformed data and then map the data lake objects to data model objects (DMOs). A data lake object is a container for the data that’s brought into Data Cloud.
products:
  - Consumer Goods
release: "264"
---
# Edit Data Lake Objects for Consumer Goods Cloud

Data lake objects (DLOs) that store transformed data and then map the data lake objects to data model objects (DMOs). A data lake object is a container for the data that’s brought into Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

1. In Data Cloud, go to the Data Lake Objects tab.​
2. ​Click **New**.
3. Select **Choose From Data Kits**.
4. Click **Next**.
5. Select a data space.
6. In the Name column, select a data lake object, and click **Next**.
7. Enter the name and API name for the data lake object as per the table.
8. In Category, select **Other**.
9. Save your changes.
10. Similarly, edit the remaining data lake objects.
    
    For Retail Execution Base:
    
    | Data Lake Object Name | Data Lake Object API Name | Category |
    | --- | --- | --- |
    | Order\_Billing\_Address\_dlo | Order\_Billing\_Address\_dlo | Other |
    | Order\_Shipping\_Address\_dlo | Order\_Shipping\_Address\_dlo | Other |
    | Account\_Billing\_Address\_dlo | Account\_Billing\_Address\_dlo | Other |
    | Account\_Shipping\_Address\_dlo | Account\_Shipping\_Address\_dlo | Other |
    
    For Retail Execution Enhanced:
    
    | Data Lake Object Name | Data Lake Object API Name | Category |
    | --- | --- | --- |
    | Account\_Billing\_Address\_dlo | Account\_Billing\_Address\_dlo | Other |
    | Account\_Receivable\_Credit\_Memo\_dlo | Account\_Receivable\_Credit\_Memo\_dlo | Other |
    | Account\_Receivable\_Invoice\_dlo | Account\_Receivable\_Invoice\_dlo | Other |
    | Account\_Shipping\_Address\_dlo | Account\_Shipping\_Address\_dlo | Other |
    | Account\_Task\_Participants\_dlo | Account\_Task\_Participants\_dlo | Profile |
    | Bill\_To\_Role\_dlo | Bill\_To\_Role\_dlo | Other |
    | Broker\_Role\_dlo | Broker\_Role\_dlo | Other |
    | Customer\_Role\_dlo | Customer\_Role\_dlo | Other |
    | Delivery\_Role\_dlo | Delivery\_Role\_dlo | Other |
    | Fund\_Role\_dlo | Fund\_Role\_dlo | Other |
    | Job\_Definition\_Template\_dlo | Job\_Definition\_Template\_dlo | Other |
    | Order\_Billing\_Address\_dlo | Order\_Billing\_Address\_dlo | Other |
    | Order\_Shipping\_Address\_dlo | Order\_Shipping\_Address\_dlo | Other |
    | POS\_POS\_Template\_dlo | POS\_POS\_Template\_dlo | Profile |
    | Promotion\_Account\_dlo | Promotion\_Account\_dlo | Other |
    | Store\_Role\_dlo | Store\_Role\_dlo | Other |
    | Tactic\_Type\_dlo | Tactic\_Type\_dlo | Other |
    | Visit\_Job\_dlo | Visit\_Job\_dlo | Other |
    | Visit\_Location\_dlo | Visit\_Location\_dlo | Profile |
11. Click **Deploy**.

When the status of all data streams changes to Active, set up the Consumer Goods Cloud data kit.