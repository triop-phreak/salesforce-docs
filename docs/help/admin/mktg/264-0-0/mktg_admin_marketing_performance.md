---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ae6f160ec7f7207dcc183235199494361183bfaf697bd90f69a7807b8463edf
title: Set Up Marketing Performance Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_marketing_performance.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2861462dd6608055bbc456eded94dd0b1353f2519f733f66f364fa4e77324272
description: Set up Marketing Performance Intelligence to unify marketing data and analytics with Data 360, Tableau Next, and the Marketing Semantic Data Model. Use embedded reports and comprehensive dashboards to analyze campaign and content performance, track marketing goals, understand customer journeys, and identify opportunities to improve ROI.
products:
  - Marketing
release: "264"
---
# Set Up Marketing Performance Intelligence

Set up Marketing Performance Intelligence to unify marketing data and analytics with Data 360, Tableau Next, and the Marketing Semantic Data Model. Use embedded reports and comprehensive dashboards to analyze campaign and content performance, track marketing goals, understand customer journeys, and identify opportunities to improve ROI.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75389e50">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75389e50 ">To turn on Marketing Performance Intelligence:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75389e50 ">
              <p><span>Data Cloud Architect</span>
              </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Marketing Cloud Admin permission sets</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75389e50 ">To view Marketing Performance Intelligence dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75389e50 ">
              <p>Tableau Next Included App Business User permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Marketing
                Cloud Manager</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note

Marketing Performance is now [Marketing Performance Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mktg_marketing_performance_intelligence.htm&language=en_US).

If you installed Marketing Performance before Winter ’26, update the app. Remove the current version, and then reinstall the latest version. See [Get the Latest Marketing Performance Intelligence Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance.htm&release=264.0.0&type=5 "To access the latest features and dashboards, remove the current Marketing Performance Intelligence app and install the latest version. Salesforce regularly updates Marketing Performance Intelligence reports and dashboards with new features, fields, and enhancements. You can find these updates in the release notes.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_important.png)

Important

Using the Marketing Performance Intelligence app consumes Data 360 credits, which can increase your bill. Learn more about [the billing impact of Data 360\-powered features](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_billing_impact.htm&language=en_US).

- **[Configure Conversion Reporting for Marketing Performance Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance_conversion_reporting.htm&release=264.0.0&type=5)**  
    Measure how your email and SMS campaigns contribute to form submissions and purchases. Conversion reporting uses first-touch and last-touch attribution with a 30-day conversion window for individual campaigns.

#### See Also

- [_Knowledge Article:_ Marketing Performance Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mktg_marketing_performance_intelligence.htm&release=264.0.0&type=5 "Marketing Performance Intelligence (MPI) combines marketing data and analytics in one place so that you can measure performance across owned channels. Use consistent metrics to evaluate campaigns and improve your marketing strategy.")

## Install Marketing Performance Intelligence

Set up Marketing Performance Intelligence for the first time with Data 360 integration, data kits, and analytics workspace.

1. From Setup, in the Quick Find box, enter Marketing Performance Intelligence, and click **Marketing Performance Intelligence**.
2. Confirm that you have these prerequisites:
    1. Make sure that you've installed the [required Marketing data kits](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_kits_install_main.htm&release=264.0.0&type=5 "Data kits contain the objects, fields, and data connections that make Marketing Cloud Next work. Marketing data kits are required for all Marketing Cloud Next users, but the sales data kit is optional based on how you manage your CRM data.") and that all associated data streams are deployed.
    2. Deploy the Sales Data Kit. To avoid deploying the full kit, [manually map](https://help.salesforce.com/s/articleView?id=data.c360_a_map_custom_data_model_objects.htm&type=5&language=en_US) these fields to the data model object (DMO) in Data 360.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <colgroup>
                    <col style="width:40%">
                    <col style="width:60%">
                  </colgroup>
                  <thead class="slds-text-title_caps ">
                    <tr class="">
                      <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d75389e237">DMO</th>
                      <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d75389e240">Fields</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="">
                      <td data-label="DMO" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75389e237 ">Contact Point Email</td>

                      <td data-label="Fields" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75389e240 ">
                        <ul>
                          <li>
                            <p>Email Latest Bounce Date Time</p>
                          </li>

                          <li>
                            <p>Email Latest Bounce Reason Text</p>
                          </li>

                        </ul>
                      </td>

                    </tr>
                  </tbody>
                </table>
    3. To personalize marketing content with data, [set up Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers.htm&type=5&language=en_US).
    4. To include web tracking data in reports, such as custom tracked link activity and form submission conversions, [configure web tracking](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_tracking_parent.htm&type=5&language=en_US).
    5. To use agent tracing capabilities in conversational analytics, turn on [Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace.htm&type=5&language=en_US) in Einstein Generative AI.
    6. To view embedded analytics for Flow elements, [install Flow Performance](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_flow_performance.htm&release=264.0.0&type=5 "Get detailed flow performance analytics for Marketing Cloud Next automation event-triggered, activation-triggered, and audience flows, powered by Tableau Next. These analytics can provide deeper insights into your flow's element runs, so you can make data-driven decisions.").
    7. To use conversion reporting, [configure identity resolution](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_identity_resolution.htm&release=264.0.0&type=5 "Identity resolution is a critical step to organizing and unifying your data. Usually, when your data originates from many systems, it’s modeled and labeled differently in each place. Identity resolution rulesets define the relationships among data model objects (DMOs) and their fields. After you configure these rules, Data 360 can organize related and duplicate data into unified individual records that marketers can use to target audiences.") to associate marketing engagement and conversion events with the same individual.
        
        For each conversion event that you want to track, verify that the required data streams are active, the required DMO fields are mapped, and the source data lake objects (DLOs) contain the corresponding conversion event data. For the required fields and values, see [Configure Conversion Reporting for Marketing Performance Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance_conversion_reporting.htm&release=264.0.0&type=5 "Measure how your email and SMS campaigns contribute to form submissions and purchases. Conversion reporting uses first-touch and last-touch attribution with a 30-day conversion window for individual campaigns.").
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <colgroup>
                    <col style="width:40%">
                    <col style="width:60%">
                  </colgroup>
                  <thead class="slds-text-title_caps ">
                    <tr class="">
                      <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d75389e359">Conversion Event</th>
                      <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d75389e362">Data Model Objects (DMOs)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="">
                      <td data-label="Conversion Event" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75389e359 ">Form Filled</td>

                      <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75389e362 ">
                        <ul>
                          <li>
                            <p>Website Engagement</p>
                          </li>

                          <li>
                            <p>Website Publication</p>
                          </li>

                        </ul>
                      </td>

                    </tr>
                    <tr class="">
                      <td data-label="Conversion Event" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75389e359 ">Order Placed</td>

                      <td data-label="Data Model Objects (DMOs)" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75389e362 ">Product Order Engagement</td>

                    </tr>
                  </tbody>
                </table>
    8. To measure how email campaigns contribute to form submissions and purchases, under **Enable Email Conversion Reporting**, turn on **Form Filled**, **Order Placed**, or both.
    9. To measure how SMS campaigns contribute to form submissions and purchases, under **Enable SMS Conversion Reporting**, turn on **Form Filled**, **Order Placed**, or both.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)
        
        Note
        
        Conversion reporting for **Form Filled** and **Order Placed** uses first-touch and last-touch attribution with a 30-day conversion window. If you've already installed Marketing Performance Intelligence, remove the app before enabling conversion reporting. Turn on Form Filled, Order Placed, or both for each channel that you want to track, and then reinstall the app. See [Get the Latest Marketing Performance Intelligence Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance.htm&release=264.0.0&type=5 "To access the latest features and dashboards, remove the current Marketing Performance Intelligence app and install the latest version. Salesforce regularly updates Marketing Performance Intelligence reports and dashboards with new features, fields, and enhancements. You can find these updates in the release notes.").
3. In the Install Marketing Performance Intelligence section, click **Install**.
    
    To start the installation, you must have both the Data Cloud Architect and Marketing Cloud Admin permission sets. Monitor the progress of the installation on the Marketing Performance Intelligence tab. To view the success or failure messages associated with your install, under Monitoring, click the event name.
4. In the Assign Marketing Performance Intelligence Permissions section, click **Go to Permission Set**. Assign the **Tableau Next Included App Business User** and the **Marketing Cloud Manager** permission sets to any users who require access to Marketing Performance Intelligence data.
    
    See [Assign Marketing Permission Sets](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_perms_assign.htm&release=264.0.0&type=5 "After you set up data streams, create users and assign permissions. To make sure that users have access to the right objects and features, use the Marketing Cloud Admin or Marketing Cloud Manager permission sets. You can assign permission sets to individual users or assign them in bulk.").
5. In the Marketing app, check the Data Management and Marketing Analytics tabs to confirm that your data and dashboards are available.
    
    To learn more about Marketing Performance Intelligence dashboards, see [Measure Success](https://help.salesforce.com/s/articleView?id=mktg.mktg_reporting.htm&release=264.0.0&type=5 "Monitoring performance and reporting on your successes are a significant part of a marketer’s job. Marketing Cloud Next includes reporting options powered by Data 360 and Tableau Next.").

## Get the Latest Marketing Performance Intelligence Dashboard

To access the latest features and dashboards, remove the current Marketing Performance Intelligence app and install the latest version. Salesforce regularly updates Marketing Performance Intelligence reports and dashboards with new features, fields, and enhancements. You can find these updates in the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note

Rich Communication Services (RCS) analytics is available by default after you [set up an eligible RCS channel](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_overview.htm&type=5&language=en_US), deploy its [required data kits](https://help.salesforce.com/s/articleView?id=mktg.um_enable_channel.htm&type=5&language=en_US), and install the latest version of the Marketing Performance Intelligence app. It doesn’t require an additional analytics license.

1. From Setup, in the Quick Find box, enter Marketing Performance Intelligence, and then click **Marketing Performance Intelligence**.
2. Go to the Marketing Performance Intelligence tab.
3. Delete the existing app.
    
    ![Marketing Performance Intelligence tab showing a successful install and a Delete button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_262_delete_mpi_app.png)
4. Make sure that you’ve updated the [required Marketing data kits](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_kits_install_main.htm&release=264.0.0&type=5 "Data kits contain the objects, fields, and data connections that make Marketing Cloud Next work. Marketing data kits are required for all Marketing Cloud Next users, but the sales data kit is optional based on how you manage your CRM data."), completed the prerequisites, and enabled any optional features that you want to use.
5. After the data kits update and show a**Deployed**status, reinstall the Marketing Performance Intelligence app from the Setup tab.
    
    ![Marketing Performance Intelligence Setup page with an Install button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_262_performance_intelligence.png)
6. To view the updated dashboard, open the Marketing Analytics tab in the Marketing app.