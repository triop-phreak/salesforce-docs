---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b46ea84825e1d4b5efb81410031449b72b1c36c5e3168a1ad51abb9851a66341
title: Prebuilt Apps for Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_prebuilt_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_prebuilt_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2e86b6bf02a64f12815e1224e5ea0ea9e366616e648c29b31b78a848bb37001
description: Use the prebuilt apps tailored for Manufacturing Cloud to implement custom business use cases and to meet process-specific requirements.
products:
  - Manufacturing
release: "264"
---
# Prebuilt Apps for Manufacturing Cloud

Use the prebuilt apps tailored for Manufacturing Cloud to implement custom business use cases and to meet process-specific requirements.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)

Important The Manufacturing Cloud Prebuilt Apps is a Non-SFDC Application as defined under, and subject to the terms of, your Main Services Agreement (f/k/a the Master Subscription Agreement) with Salesforce. [https://www.salesforce.com/company/legal/agreements.jsp](https://www.salesforce.com/company/legal/agreements.jsp)

See [Support for Manufacturing Sample Apps](https://help.salesforce.com/s/articleView?id=003876196&type=1&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note

To install some of these apps, you need a special Learning trial org. See [Create a Manufacturing Cloud Trial Org](https://help.salesforce.com/s/articleView?id=ind.mfg_learn_trial_orgs.htm&release=264.0.0&type=5 "Get hands-on experience with Manufacturing Cloud and Rebate Management in a full-featured trial experience. Trial orgs are intended for proof of concept and guided self-exploration. Trial orgs expire in 30 days.").

- **[Generate Forecasts for Product Categories](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_product_category.htm&release=264.0.0&type=5)**  
    Extend the default Data Processing Engine templates that work with Advanced Account Forecasting to generate forecasts at any level in the product category hierarchy. Help your account managers, regional managers, and financial analysts get better demand visibility. View granular forecasts that help you identify high and low performers in each product category.
- **[Generate Forecasts for Key Revenue Measures](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_revenue_measures.htm&release=264.0.0&type=5)**  
    Extend the default Data Processing Engine templates that work with Advanced Account Forecasting to allow your users to view forecasts for key revenue measures. Help your account managers, regional managers, and financial analysts understand the key revenue measures to improve sales and manage gross margin percentage at a product level. View forecasts for revenue measures along with net profit and sales visibility at a product level and take the steps required to improve profitability.
- **[Map Fields with the Object Hierarchy Mapping Package](https://help.salesforce.com/s/articleView?id=ind.mfg_object_category_hierarchy.htm&release=264.0.0&type=5)**  
    Create field mappings between objects for the ConvertToSalesAgreement and EligibleProgramRebateType usage types, to help you set up your data in Manufacturing Cloud. These mappings can help account managers define relationships between Opportunities and Sales Agreement objects used during the conversion of opportunities to sales agreements. Or define relationships between Transaction Journal and aggregate objects used in Rebate Management.
- **[Debug Your Data Processing Engine Definitions](https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_parent.htm&release=264.0.0&type=5)**  
    Optimize your Data Processing Engine (DPE) definitions by using the Data Processing Engine Debug prebuilt app. Get the count of records that pass through the nodes of a DPE definition to verify how interlinked nodes behave, to test new customizations, and to investigate errors. Get a visual representation of a DPE definition to explore its nodes and their connections, to plan customizations, and to troubleshoot issues.
- **[Register Products and Assign Warranties Quickly](https://help.salesforce.com/s/articleView?id=ind.mfg_productregistration_parent.htm&release=264.0.0&type=5)**  
    Sales and service representatives swiftly register assets, associate assets with accounts and contacts, and assign asset warranties using the Product Registration prebuilt app. The Product Registration prebuilt app is made up of OmniStudio components, Lightning Web Component bundles, a Lightning Page, and a tab. The prebuilt app can be used in the Salesforce desktop site and in the Salesforce mobile app.
- **[Calculate Actuals for Sales Agreements Using the Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.mfg_actuals_dpe_parent.htm&release=264.0.0&type=5)**  
    The Calculate Actuals Using Data Processing Engine prebuilt app helps you automatically calculate actual quantity and actual revenue of sales agreements using a Data Processing Engine definition. You can calculate actual quantities and revenues for past, current, and future schedules of one or more sales agreements. You can also specify the status of orders that are considered for the calculation. You can also schedule the calculation via a predefined scheduled flow, and customize the actuals calculation logic by customizing the predefined Data Processing Engine template.
- **[Calculate Forecasts for Accounts in a Hierarchy](https://help.salesforce.com/s/articleView?id=ind.mfg_account_hierarchy_forecasting_parent.htm&release=264.0.0&type=5)**  
    Generate forecasts for all accounts in a hierarchy and see the rolled up forecast values at a parent account level. Use Data Processing Engine templates, custom fields, and a sample forecast set to calculate and roll over forecast for all child accounts and display the cumulative data at the parent account level. Empower your country managers, regional managers, and account managers to collaborate on forecasts and review the adjusted values.
- **[Track a Contact’s Orders, Order Products, and Cases Easily](https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_parent.htm&release=264.0.0&type=5)**  
    The Order Visibility prebuilt app gives sales and service representatives a holistic view into a contact’s orders and track orders’ key details, associated order products, and associated cases. They can also launch an intuitive flow to swiftly create cases associated with an order. With this prebuilt app, admins can add a preconfigured flexcard that shows these details to the Service Console for Manufacturing, an Experience Cloud site, or a contact record page. The prebuilt app is made up of OmniStudio components, permission sets, and a custom field.
- **[Generate Forecasts Based on Opportunity Product Schedules](https://help.salesforce.com/s/articleView?id=ind.mfg_opptylineitemschedules_parent.htm&release=264.0.0&type=5)**  
    The Advanced Account Forecasts with Opportunity Line Item Schedules prebuilt app extends the default Data Processing Engine (DPE) templates to generate forecasts based on opportunity products schedules. With these forecasts, sales and finance teams can get better visibility into realized revenue on opportunities and potential opportunity quantity and revenue over time. They can create more informed sales timelines and plan their work better.
- **[Create Warranty Claims by Using the Workflow](https://help.salesforce.com/s/articleView?id=ind.mfg_warrantyclaims_parent.htm&release=264.0.0&type=5)**  
    Partners and agents create warranty claims by using the Warranty Claims prebuilt app. The Warranty Claims prebuilt app consists of Omnistudio components, Lightning Web Component bundles, a Lightning Page, and a tab. You can use the prebuilt app in the Salesforce desktop site and in the Salesforce mobile app. If you buy a product and wish to claim reimbursement for the cost of repairs done under warranty, use this guided workflow to quickly create a warranty claim.