---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cc5765a7727cc86c98f746c732e991ab285cf53479b89f0c639887c558617a8
title: Main Objects in Customer Master
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_admin_customer_and_related_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_customer_and_related_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b07a53adbe645f684f97782fed0d7d8db8592fe973b9092120d7c7bb3f02d58
description: Customer Master objects store information about customer hierarchies, contacts, users, roles, and relationships.
products:
  - Consumer Goods
release: "264"
---
# Main Objects in Customer Master

Customer Master objects store information about customer hierarchies, contacts, users, roles, and relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

The image shows the objects to manage account information.

![Objects under Customer Master](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/CG_TPM_DataModel1_MasterDataCustomer.png)

This table lists the main objects in Customer Master.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42815e83">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42815e86">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42815e89">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e83 ">Account</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e86 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e89 ">Stores information about your customers. An account can be a retailer,
              distributor, wholesaler, or consumer.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e83 ">Attachments or Files</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e86 ">cgcloud__Promotion_Attachment__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e89 ">
              <p>Stores files for promotions in these formats. Each file can have a maximum size
                of 25 MB.</p>
              <ul>
                <li>Text File (txt)</li>
                <li>PDF (pdf)</li>
                <li>Word Document (docx)</li>
                <li>Excel Spreadsheet (xlsx)</li>
                <li>PowerPoint Presentation (pptx)</li>
                <li>ZIP Archive (zip)</li>
                <li>AVI Video (avi)</li>
                <li>GIF Image (gif)</li>
                <li>TIFF Image (tif, tiff) </li>
                <li>JPEG Image (jpg, jpeg)</li>
                <li>PNG Image (png)</li>
                <li>WAV Audio (wav)</li>
                <li>MP3 Audio (mp3)</li>
                <li>BMP Image (bmp)</li>
                <li>Word Document (doc)</li>
                <li>Excel Spreadsheet (xls)</li>
                <li>PowerPoint Presentation (ppt)</li>
                <li>MKV Video (mkv)</li>
                <li>MPG Video (mpg)</li>
                <li>MPEG Video (mpeg)</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e83 ">Customer Extension</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e86 ">cgcloud__Account_Extension__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e89 ">
              <p>Stores additional account information such as account classification, status,
                complex pricing configuration, account roles, and Trade Promotion
                Management(TPM)-specific information, such as:</p>
              <ul>
                <li>Promotion validity for active promotion</li>

                <li>Account plan type</li>

                <li>Fund validity for fund assignments</li>

                <li>Overdraft details</li>

              </ul>
              <p style="margin-bottom:0;">Customer extension details are used during TPM business processes such as funds,
                claims, or promotions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e83 ">Customer Relationship</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e86 ">cgcloud__Account_Relationship__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e89 ">
              <p>Specifies the relationship between two customers:</p>
              <ul>
                <li>Bill To</li>

                <li>Delivery Recipient</li>

                <li>Payee</li>

                <li>Payer</li>

                <li>Wholesaler</li>

              </ul>
              <p>For example, if Customer A is the delivery recipient and Customer B is the
                bill-to party, for orders that are shipped to Customer A, bills are sent to
                Customer B.</p>
              <p style="margin-bottom:0;">You can set the validity for the role in the Customer Extension object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e83 ">Customer Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e86 ">cgcloud__Account_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e89 ">
              <p>Template to create an account. </p>
              <p style="margin-bottom:0;">The KPI Set and the product aggregation level attributes in customer template
                affect the behavior of the promotions</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e83 ">KPI</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e86 ">cgcloud__KPI_Definition__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e89 ">
              <p style="margin-bottom:0;">Indicators to assess the performance of an account. KPIs can be one monetary,
                volume, or percentage measure shown in an account plan, advanced promotion, or
                claim. For example, actual volume, base volume, or target revenue.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e83 ">KPI Sets</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e86 ">cgcloud__KPI_Set__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e89 ">
              <p>A list of individual KPIs.</p>
              <p>A KPI set is mapped to a business process by using business templates. For
                example, the list of KPIs shown in an account plan is based on the KPI set
                selected in the customer template. Similarly, for payments or funds, the KPI set
                is mapped to the payment template or fund template, respectively.</p>
              <p style="margin-bottom:0;">KPIs at a parent level are read-only and are the aggregations of all child
                KPIs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e83 ">Product Manager</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e86 ">cgcloud__Product_Category_Share__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e89 ">A user assigned as a product’s manager. A product’s manager can plan promotions
              for the product.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e83 ">Promotion Attachment Link</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e86 ">cgcloud__Promotion_Attachment_Link__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e89 ">Junction object that references between promotion and promotion
              attachment.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e83 ">Sales Organization</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e86 ">cgcloud__Sales_Organization__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e89 ">
              <p>Business segments to structure your data and business processes by your
                organizational unit. For example, one sales org for the EMEA region and another
                sales org for the APAC region.</p>
              <p>Base business segmentation on geographical territories, product division, or
                account team.</p>
              <p style="margin-bottom:0;">Each business template is related to a sales org. Records created using the
                templates are available only for the related sales org.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e83 ">Sub-Account</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e86 ">cgcloud__Sub_Account__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e89 ">Subset of accounts whose KPIs add to the parent account KPIs in the account
              plan. For example, volume for supermarkets or hypermarkets.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e83 ">Trade Org Hierarchy</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e86 ">cgcloud__Account_Trade_Org_Hierarchy__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e89 ">
              <p>Stores relationships between your accounts as parent-child relationships.
                Hierarchies can be based on location or on characteristics that define an
                account's business strategies.</p>
              <p>For example, one headquarter (NTO - Atlanta) manages multiple stores and several
                headquarters of different regions with a managing unit above them (NTO - Co).</p>
              <p>You need Trade Org Hierarchy to plan for TPM activities at the parent level.
                Child accounts inherit the activities from the parent account.</p>
              <p style="margin-bottom:0;">The relationships are time dependent and are valid for the defined time
                frame.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e83 ">Week or Day Distribution Profiles</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e86 ">cgcloud__Week_Day_Share_Profile__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42815e89 ">Stores customer information about the breakdown of product or category
              deliveries for each day of the week. Weekly profile is updated when rates are
              changed during the week or during mid-week promotions.</td>

          </tr>
        </tbody>
      </table>