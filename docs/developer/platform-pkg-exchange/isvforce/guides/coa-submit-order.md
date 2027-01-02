---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9559305109d4275fcd7a7c2ad78e5f3fae00a7b8289b338811d3f64b2199a5b
title: Submit an Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/coa-submit-order.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/coa-submit-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f6103b2fc6be5469fe8b9d43b18c6876b751bd3088b734d6b97843451b84d4f
products:
  - AppExchange
---

# Submit an Order

Submit an order to Salesforce when a customer purchases new products or requests changes to a subscription. If you’re ordering products for a new customer, verify that you have the customer’s Salesforce org ID before you create the order.

## Before You Begin

| User Permissions Needed |                                          |
| ----------------------- | ---------------------------------------- |
| To submit orders:       | COA User<br><br>OR<br><br>COA Admin User |

## Steps

1.  Log in to the org where the COA is installed.

2.  Open the App Launcher, and click **Partner Order**.

3.  On the Service Orders tab, click **New** to open the order submission wizard.

4.  Specify customer (1) and contract types (2), and then select a contract from the menu.

    ![The first step in the COA order wizard with callouts on the customer type and contract type areas.](https://developer.salesforce.com/docs/media/coa_wizard_step_1.png)

5.  Provide customer details (1), review order terms and conditions (2), and then click **Next**.

    ![The first step in the COA order wizard with callouts on the customer details and order terms and conditions areas.](https://developer.salesforce.com/docs/media/coa_wizard_step_1_2.png)

6.  To add products to the order, click ![The plus icon on step 2 of the COA order wizard.](https://developer.salesforce.com/docs/media/coa_plus_symbol.png), and then click **Next**.

    ![The second step of the COA order wizard with a callout around the add product icon.](https://developer.salesforce.com/docs/media/coa_wizard_step_2.png)

7.  Enter a license quantity (1) and the customer’s monthly unit price (2), and then click **Next**.

    ![The third step of the COA order wizard with callouts on the license quantity and monthly unit price areas.](https://developer.salesforce.com/docs/media/coa_wizard_step_3.png)

8.  Enter the service and order dates (1), and then review and accept the terms and conditions (2). For the Service Start Date field, enter the date that the customer’s subscription starts. The service start date of an initial order determines your customer’s monthly or annual contract renewal date. Salesforce invoices you on the service start date of your order, not the date you submit the order.

    ![The fourth step of the COA wizard with callouts on the service and order dates and terms and conditions checkbox](https://developer.salesforce.com/docs/media/coa_wizard_step_4.png)

9.  Click **Submit**, or save the order as a draft and submit it later.

## Next Steps

After you submit an order, it’s sent to Salesforce for processing and activation or provisioning. To check the status of an order, go the Service Orders tab.
