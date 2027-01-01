---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f8aa563e3d3fab3e42cf857104bfea55d8c43700f6c2d3eac2b57d5544917cf
title: Configure Catalog and Order Feeds for B2C Commerce Einstein Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_einstein_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_einstein_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e701280160cec12d82f2432f5769721f21af24ec0d70c1d6a9e49f5ce39d0367
description: Schedule catalog and order feeds on your production instance so B2C Commerce Einstein can train on your product and order data before you use its features.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Catalog and Order Feeds for B2C Commerce Einstein Deployment

Schedule catalog and order feeds on your production instance so B2C Commerce Einstein can train on your product and order data before you use its features.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

The feeds export important properties about your product catalog and orders to B2C Commerce Einstein. Einstein employs this data to train the machine learning models used to generate results for the B2C Commerce Einstein features that you choose to activate on your storefront. Einstein also feeds the data into Einstein Configurator. Use Einstein Configurator to configure business rules that fine-tune how Einstein generates recommendations.

Configuring these feeds controls how often catalog and order data is exported.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Configure catalog and order feeds only on production instances. Einstein doesn't support feeds from staging or development instances. If you enable feeds for staging or development, they show as successful in Business Manager but the site isn't deployed. Feeds from all instances land under the same site ID, so a staging or development feed can overwrite the production catalog and add test orders to the data Einstein learns from.

To configure catalog and order feeds:

1. In Business Manager, click the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Operations** | **Einstein Status Dashboard**.
2. Using the dropdown menu to the right of each site, select **Configure**.
    
    The Einstein Configuration window opens.
3. If the **Host** field is blank, enter the host name for the current site.
    
    For example, www.myCompanyName.com.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note When specifying the host URL, don't include `https://`.
4. For **Region - Select the primary location of your shoppers**, select **Americas**, **APAC**, or **EU**.
    
    This setting specifies where to physically store and process predictive data. Configure the region setting on the production instance only.
5. Under **Include**, select the checkboxes that apply.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85340e145">Action</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85340e148">Select …</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e145 ">Generate product recommendations on product details pages for
                  products that are out of stock.</td>

                <td data-label="Select …" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e148 ">
                  <p><strong class="uicontrol">Out-of-Stock Products</strong></p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> With this
                        option, Einstein stores out-of-stock product catalog information,
                        to continue recognizing out-of-stock product IDs that shoppers
                        viewed, and to honor any applied recommender rules.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e145 ">Storefront catalogs that use the product type: <strong>Variation
                    Group</strong>.</td>

                <td data-label="Select …" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e148 "><strong class="uicontrol">Variation Group Products</strong></td>

              </tr>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e145 ">Product catalogs that contain data for products beyond the default
                  locale.</td>

                <td data-label="Select …" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e148 "><strong class="uicontrol">Multi-Locale</strong></td>

              </tr>
            </tbody>
          </table>
6. To export orders created after a specific date, specify a value in the **Export Orders Created After** field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note When specifying this value, provide either the date your site went live on B2C Commerce or two years, whichever is the smaller value.
7. In the **Maximum Orders per Run** field, enter the anticipated number of orders on a peak day.
    
    The default value is 10,000. For example, for a setting of 100,000 orders, the order feed processing time is about 30 minutes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note For new sites with large order histories, we recommend that you set the maximum to more than 10,000 orders. With this setting, the order feed imports orders from the most recent date instead of taking many days to catch up to the current day. If the order feed isn't up to date, Commerce Insights might not generate. Commerce Insights shows shopper basket visualization for the previous week by default. You can view up to the past 30 days.
8. Set the **Schedule Catalog and Order Feed** switch to **On**.
    
    The **Catalog Feed** and **Order Feed** sections appear when the switch is **On**. If the switch is **Off**, catalog and order feeds aren't scheduled for the site.
9. In the **Catalog Feed** section, set these fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85340e274">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85340e277">Recommendations</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e274 ">Start Date and Time</td>

                <td data-label="Recommendations" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e277 ">
                  <p>To make sure that Einstein receives your most current product
                    information or recent product launches, schedule jobs to run shortly
                    after replication from staging to production completes. Configure the feed on
                    the production instance.</p>
                  <p style="margin-bottom:0;">To view
                    the completion time, on the staging instance, in Business Manager, click the App Launcher <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png" alt="App Launcher"></span>, and then select <span class="menucascade"><strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Replication</strong> | <strong class="uicontrol">Data Replication</strong></span>. On the Data Replication Processes page, use the
                    End column for processes whose Type is Transfer &amp;
                    Publication. The start date can't be in the past.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e274 ">Time Unit</td>

                <td data-label="Recommendations" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e277 ">Day</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e274 ">Frequency</td>

                <td data-label="Recommendations" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e277 ">
                  <p>1</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Run a daily catalog feed so Einstein stays up to date
                        with changes. The first run exports all products. Later runs
                        export only available products.</div>
                    </div>
                  </div>
                </td>

              </tr>
            </tbody>
          </table>
10. In the **Order Feed** section, set these fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85340e360">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85340e363">Recommendations</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e360 ">Start Date and Time</td>

                <td data-label="Recommendations" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e363 ">Schedule jobs for off-peak ordering times. The start date can't be in the past.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e360 ">Time Unit</td>

                <td data-label="Recommendations" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e363 ">Day</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e360 ">Frequency</td>

                <td data-label="Recommendations" class="slds-cell-wrap" style="vertical-align:top;" headers="d85340e363 ">
                  <p>1</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Because Commerce Insights uses orders from the last seven
                        days, configure a daily order feed to keep it up to date. Order
                        feeds are also used in the Product Affinity Algorithm for the
                        Product Recommendations strategy.</div>
                    </div>
                  </div>
                </td>

              </tr>
            </tbody>
          </table>
11. Click **Save**.
    
    The job configuration was saved successfully.
12. (Optional) To run the feeds immediately, open the menu to the right of the site and select **Run Catalog**, **Run Orders**, or both.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note **Run Catalog** and **Run Orders** appear after the site is configured.
13. Wait at least 24–48 hours for deployment to complete.
    
    To check progress, see [Monitor the B2C Commerce Einstein Status Dashboard](https://help.salesforce.com/s/articleView?id=cc.b2c_monitor_einstein_deployment_status.htm&release=264.0.0&type=5 "Check the status of your catalog and order deployments and verify the quality of your data.").
14. Log a ticket with Salesforce Support and request to be added as an initial Site Admin to the Configurator.
15. After you are added as the Site Admin, open the Einstein Configurator and navigate to **Admin** | **User Management**. Add additional users as needed.
    
    Users need an Account Manager account in the relevant organization, but don't need a specific Account Manager role.

#### See Also

- [Monitor the B2C Commerce Einstein Status Dashboard](https://help.salesforce.com/s/articleView?id=cc.b2c_monitor_einstein_deployment_status.htm&release=264.0.0&type=5 "Check the status of your catalog and order deployments and verify the quality of your data.")
- [B2C Commerce Einstein Status Dashboard Error and Warning Messages](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_self_service_support.htm&release=264.0.0&type=5 "Match an error or warning on the B2C Commerce Einstein Status Dashboard to the likely cause and the change to make.")
- [Configure Catalog and Order Feeds for B2C Commerce Einstein Deployment (Video)](https://youtu.be/5YKKqpNuqds?si=kwSoyakQjLI9JX9n)