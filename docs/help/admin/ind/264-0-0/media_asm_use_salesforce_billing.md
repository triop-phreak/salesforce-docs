---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c87383ca91b82a91687b35fcc61c6002aaff79663dc52aba35188f833818c7ed
title: Manage Your Invoices with Salesforce Billing in Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_use_salesforce_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_use_salesforce_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88e37f7f2c1a90366e48fc893256c5b1ee40160f5c8ec57c15ed64a95e419d6d
description: Salesforce Billing integrates with Advertising Sales Management to facilitate timely and seamless billing for your services.
products:
  - Media
release: "264"
---
# Manage Your Invoices with Salesforce Billing in Advertising Sales Management

Salesforce Billing integrates with Advertising Sales Management to facilitate timely and seamless billing for your services.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Before you begin, be sure that you have completed the [Salesforce Billing Integration with Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_about_advertising_sales_management_billing_integration.htm&release=264.0.0&type=5 "Advertising Sales Management integrates with Salesforce Billing to leverage the billing features and functionality, enabling you to automate the process of raising and delivering invoices to your customers.").

## Generate Invoices with Invoice Scheduler

Setting up an invoice scheduler enables Advertising Sales Management to automate invoice generation for your billable order products.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

By default, an invoice scheduler is set up in your Advertising Sales Management org. If required, you can edit the fields on the Invoice Scheduler page. You can also create your own invoice schedulers. To create an invoice scheduler, complete the following steps:

1. In the app launcher, search for Invoice and click **Invoice Schedulers**.
2. Click **New**.
3. Enter a name and type for the invoice scheduler you are creating, along with a start date and time, and weekly or month configuration. To automatically post the generated invoices, select the Automatically Post Invoices option.
4. Click **Save**.

## Manually Generate Invoices for Orders

Salesforce Billing automatically generates and sends invoices to customers based on the configurations you made at the time of setting up Salesforce Billing. In some cases, however, you might require to manually generate an invoice for a specific order.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

To manually generate an invoice for a specific order, complete the following steps:

1. In the app launcher, search for Order and click **Orders**.
2. Navigate to the order for which you want to generate an invoice. You can generate invoices only for activated orders.
3. Expand the quick actions menu and click **Edit**.
4. Under the Billing Information section, select the **Bill Now** option.
5. Click **Save**.

You'll see the newly generated invoice listed in the Invoice section under the Related tab of the Order. The invoice is automatically sent to the customer.

## Generate and Share Invoices With External Users

From the Advertising Sales Management admin console, you can share posted invoices with external customers.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

To do so, complete the following steps:

1. In your Advertising Sales Management org, use the app launcher to navigate to **Invoices**.
2. Click the invoice number for the invoice you want to share with your external users.
3. Click **Generate Invoice**.
4. After the invoice is generated and saved, click **Preview**.
5. Click **Share**.
6. Under Who can Access, enable **Customer Access**.
7. Click **Create Link** and confirm.
    
    A public link is created for the invoice, and anybody with the link can view or download the file.

## Cancel Upcoming Invoice Runs

Delete the Scheduled Job record of an upcoming invoice run to cancel it.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

An Invoice Run occurs at periodic intervals, based on the Invoice Scheduler configuration. If you've changes the terms or amounts of an order in a way that disqualifies it from the invoice runs created by your current invoice scheduler, then you may decide to cancel upcoming invoice runs for that particular invoice scheduler. After you cancel upcoming invoice runs for a scheduler, either edit the existing scheduler or create a new one that will include your changed order.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note Deleting only the invoice scheduler does not stop scheduled runs. If you delete the scheduler without stopping invoice runs, Salesforce Billing continues to run the jobs, generating inaccurate invoices, as a result.

1. Go to **Settings** and click **Setup**.
2. In Quick Find, enter Jobs and click **Scheduled Jobs**.
3. Find the job name of the invoice scheduler that you want to cancel.
4. In the Action column next to the job, click **Del**, and then click **OK**.

**See Also**

[Manage Your Billing Processes with Salesforce Billing](https://help.salesforce.com/s/articleView?id=sales.blng_billing_parent.htm&type=5&language=en_US)