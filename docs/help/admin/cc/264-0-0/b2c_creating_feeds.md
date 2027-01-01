---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9af52591f8bf44710f441cb24df785836afb23db8cbaca1ec86973bef23e8587
title: Creating Active Data Feeds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_feeds.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_feeds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eefe8b1fc87a67d7c5fa9113c5eb5a0e3016daf3d74a90e69e668d66355eb11b
description: When active data is enabled for your B2C Commerce site, certain data, as defined by Business Manager system objects, is captured on your Production instance. These data are automatically imported into your Production and Staging instances.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Creating Active Data Feeds

When active data is enabled for your B2C Commerce site, certain data, as defined by Business Manager system objects, is captured on your Production instance. These data are automatically imported into your Production and Staging instances.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Active data feeds are replicated, but active data is not.

To use this data on your Sandbox instance, download the data (.csv format) from the Production instance and import it into your Sandbox instance. You can also obtain the csv file directly via WebDAV from the impex directory on your Production instance.

To use this data for extra analysis or reporting outside Salesforce B2C Commerce, export it.

The captured data is defined in the _CustomerActiveData_ and _ProductActiveData_ system objects. Most the attributes for these system objects are used in the following automatic feeds by B2C Commerce's Merchandising Analytics process:

- B2C Commerce Product Active Data
- B2C Commerce Product Weekly Active Data
- B2C Commerce Customer Active Data
- B2C Commerce Customer Weekly Active Data

Some of the attributes of these system objects, however, are not used in any feed. If you want to use these attributes, as shown in the following table, you must create feeds for them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207698e71">System object</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207698e74">Attribute</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="System object" class="slds-cell-wrap" style="vertical-align:top;" headers="d207698e71 ">CustomerActiveData</td>

          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d207698e74 ">
            <p>Customer.returnItems</p>
            <p>returnValue</p>
            <p style="margin-bottom:0;">returns</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="System object" class="slds-cell-wrap" style="vertical-align:top;" headers="d207698e71 ">ProductActiveData</td>

          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d207698e74 ">
            <p>availableDate</p>
            <p>costPrice</p>
            <p style="margin-bottom:0;">returnRate</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If you don't feed in values for the availableDate attribute, B2C Commerce uses the creationDate attribute instead. B2C Commerce creates this attribute when you add a product.

If you create other custom active data attributes, you must feed them in as well. For example, create different feeds for attributes that require a different import frequency (daily versus weekly) or are fed from different backend systems.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Create a maximum of three feeds for each type: _product_ or _customer._

Unlike with B2C Commerce import/export files, active merchandising feeds don't have a set schema. Instead, define the feed format in Business Manager, which you can then import or export into any other instance using Site Import/Export.

Next, create feed files and then import the feeds for data analysis. You can also automate the active data feed import.