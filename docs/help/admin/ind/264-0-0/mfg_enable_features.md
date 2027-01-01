---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 164f927e268067f2e6fb15510074ebdcc1762ba9061ff278a50c3532f369bb42
title: Enable Features for Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_enable_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_enable_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d7a9a10399f66d993ba199b7cc8eb7966d0b87785edebb6b870f07948eb139f
description: Turn on settings in Setup to enable Manufacturing Cloud features. To get started with certain features, you must set up some prerequisites and additional configurations.
products:
  - Manufacturing
release: "264"
---
# Enable Features for Manufacturing Cloud

Turn on settings in Setup to enable Manufacturing Cloud features. To get started with certain features, you must set up some prerequisites and additional configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43767e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43767e72 ">To enable features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43767e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To enable the features for Manufacturing Cloud, first assign yourself the System Administrator user profile. Then, assign the required permission set licenses and permission sets to your User record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note This topic covers the settings of key features in Manufacturing Cloud. If you’re using additional features and other products, enable them separately.

1. To manage your run-rate business by using sales agreements, turn on Sales Agreements Foundations.
    1. From Setup, in the Quick Find box, enter Manufacturing, and then select **Sales Agreements**.
    2. Turn on Sales Agreements Foundations.
2. To help account managers to create targets for revenue, quantity, and other targets and allocate them to team members, turn on Account Manager Targets.
    
    1. From Setup, in the Quick Find box, enter Account Manager Targets, and then select **Account Manager Targets**.
    2. Turn on Account Manager Targets.
    
    ![Enable Account Manager Targets](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_amt_enable.png)
3. To generate holistic, configurable forecasts for your entire book of business, turn on Advanced Account Forecasting.
    
    Also, enable Data Pipelines to use the Data Processing Engine to aggregate data and calculate forecasts.
    
    1. From Setup, in the Quick Find box, enter Advanced Account Forecasting, and then select **Advanced Account Forecasting** .
    2. Turn on Advanced Account Forecasting.
    
    ![Enable Advanced Account Foecasting](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_aaf_enable.png)
4. To help your account managers track forecast numbers for their accounts, turn on Account Forecasting.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)
    
    Important We recommend that you use the newer version of forecasting called Advanced Account Forecasting instead of Account Forecasting. Enabling both Advanced Account Forecasting and Account Forecasting in your org can cause forecast data disruption or unforeseen errors.
    
    1. From Setup, in the Quick Find box, enter Account Forecasting, and then select **Account Forecasting**.
    2. Turn on Account Forecasting.
5. To help users use program-based business features and derive forecasts from their customer’s forecasts, turn on Program Based Business.
    
    Also, enable Advanced Account Forecasting to create forecast sets, and Data Pipelines to use the Data Processing Engine templates to generate manufacturing program component forecasts.
    
    1. From Setup, in the Quick Find box, enter Program Based Business, and then select **Program Based Business**.
    2. Turn on Program Based Business.
    
    ![Enable Program Based Business](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_enable.png)
6. To help users plan and perform visits to partners and distributors, turn on Partner Visit Management.
    1. From Setup, in the Quick Find box, enter Partner Visit Management, and then select **Partner Visit Management**.
    2. Turn on Partner Visit Management.
        
        ![Enable Partner Visit Management](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/pvm_enable.png)
7. To give customer service representatives and service technicians access to the Service Console for Manufacturing and the Asset Service Console for Manufacturing, turn on Service Console for Manufacturing.
    
    Manufacturing Cloud includes a predefined console app for the Service Console for Manufacturing. However, you must configure the console’s components to meet your business needs. To learn more, see [Set Up Service Console for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.mfg_service_excellence_admin_parent.htm&release=264.0.0&type=5 "Get started by enabling Service Console for Manufacturing in Setup. Assign users the appropriate permission sets to give them access to Service Console for Manufacturing and service console components. Configure the service console components to fine-tune each step in your service experience.").
    
    1. From Setup, in the Quick Find box, enter Service Console for Manufacturing, and then select **Service Console for Manufacturing**.
    2. Turn on Service Console for Manufacturing.
8. To define warranty standards and terms, and process warranty claims, turn on Warranty Lifecycle Management.
    
    1. From Setup, in the Quick Find box, enter Warranty Lifecycle Management, and then select **Warranty Lifecycle Management**.
    2. Turn on Warranty Lifecycle Management.
    
    ![Enable Ship and Debit Process Management in Setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/warranties_enable.png)
9. To use features that help you manage asset service operations, turn on Asset Service Lifecycle Management.
    
    Turn on this setting to use Product Service Campaign and other features that help you manage asset service operations. For more details, [Asset Service Lifecycle Management](https://help.salesforce.com/s/articleView?id=xcloud.aslm_asset_service_lifecycle_management.htm&type=5&language=en_US).
    
    1. From Setup, in the Quick Find box, enter Asset Service Lifecycle Management, and then select **Asset Service Lifecycle Management Settings**.
    2. Turn on Asset Service Lifecycle Management.
10. To monitor your asset fleet activities, turn on Fleet Management.
    1. From Setup, in the Quick Find box, enter Fleet, and then select **Fleet Management**.
    2. Turn on Fleet Management.
11. To configure interactive timelines that visualize information about customers and assets, turn on Timeline.
    
    After you turn on Timeline, you can’t turn off the feature.
    
    1. From Setup, in the Quick Find box, enter Timeline, and then select **Timeline**.
    2. Turn on Timeline.
12. To set up and configure a search experience to help users search for inventory stock based on multiple criteria, turn on Criteria-Based Search and Filter.
    
    For more details, see [Asset Service Lifecycle Management](https://help.salesforce.com/s/articleView?id=xcloud.aslm_asset_service_lifecycle_management.htm&type=5&language=en_US).
    
    1. From Setup, in the Quick Find box, enter Criteria-Based Search and Filter, and then select **Criteria-Based Search and Filter**.
    2. Turn on Criteria-Based Search and Filter.
13. To access Knowledge in the Service Console for Manufacturing, turn on Lightning Knowledge.
    
    To enable Lightning Knowledge, you must have one article type. For more details, see [Set Up and Configure Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_set_up.htm&type=5&language=en_US).
    
    1. From Setup, in the Quick Find box, enter Knowledge, and then select **Knowledge Settings**.
    2. On the Knowledge Settings page, click **Edit**.
    3. Select **Enable Lightning Knowledge**.
14. To create Experience Cloud sites and collaborate with partners, turn on Digital Experiences.
    
    For more details, see [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US).
    
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Digital Experiences**.
    2. On the Settings page, select **Enable Digital Experiences**.
        
        If enhanced domains are enabled in your org, 'you can view your digital experiences domain. It includes your My Domain name in the format MyDomainName.my.site.com for production orgs.
    3. If enhanced domains aren’t enabled in your org, select a domain name, and click **Check Availability** to make sure that it’s not already in use.
    4. Save your changes.
15. To build guided, branded applications and workflows, turn on Omnistudio.
    1. From Setup, in the Quick Find box, enter Omnistudio, and then select **Omnistudio Settings**.
    2. Turn on Standard Omnistudio Runtime.
16. To run and manage Data Processing Engine definitions, turn on Data Pipelines.
    
    1. From Setup, in the Quick Find box, enter Data Pipelines, and then select **Get Started**.
    2. Turn on Data Pipelines.
    
    ![Enable Data Pielines](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_data_pipelines_enable.png)
17. To help users to automate complex decision-making by using expression sets and lookup tables, turn on Business Rules Engine features.
    1. From Setup, in the Quick Find box, enter Business Rules Engine Settings, and then select **Business Rules Engine Settings**.
    2. Turn on Industries Cloud Common Decision Tables Access.
18. To streamline the usage of data in applications and procedures, turn on Context Service.
    1. From Setup, in the Quick Find box, enter Context Service Settings, and then select **Context Service Settings**.
    2. Turn on Context Definitions.
19. To store the account and contact information of individual people in account records, turn on Person Accounts.
    
    See [Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US).