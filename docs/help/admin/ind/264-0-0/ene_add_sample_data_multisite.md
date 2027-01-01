---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ef8703854e72c0a8e6034f2940fdc6c379db71157f0184f94a7473a84d1fc0a
title: Add Sample Data for Multisite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_add_sample_data_multisite.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_add_sample_data_multisite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fd829d79bc3d53b3c00838dc756b5d60d254353a46b86e08934a28f0c8de45b
description: Upload sample data for multisite features and activate the price book.
products:
  - Energy and Utilities
release: "264"
---
# Add Sample Data for Multisite

Upload sample data for multisite features and activate the price book.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50811e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50811e70 ">To create user profiles and users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50811e70 ">Energy &amp; Utilities Cloud Features</td>

          </tr>
        </tbody>
      </table>

1. Download the two sample files:
    
    - [EUMultisiteSampleData.cls](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EUMultisiteSampleData.cls)
    - [EUMultisiteSampleDataCreation.cls](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EUMultisiteSampleDataCreation.cls)
2. Upload and configure the sample data. Repeat the following steps for each of the downloaded sample files.
    1. From **Setup**, in the Quick Find box, enter and select Apex Classes.
    2. Select **New** and copy the code from each downloaded file into a new Apex Class window, saving each one.
    3. From **Setup**, select **Developer Console**.
    4. In the Developer Console, select **Debug**, and then **Open Execute Anonymous Window**.
    5. Paste the following code snippet into the anonymous window: \[Downloaded file name without the extension\].createRecords();
        
        If your file name is EUMultisiteSampleDataCreation.cls, copy this code into the anonymous window: EUMultisiteSampleDataCreation.createRecords();.
    6. Select **Execute**.
3. [Activate the Price Book](https://help.salesforce.com/s/articleView?id=ind.ene_activate_pricing_book.htm&language=en_US).