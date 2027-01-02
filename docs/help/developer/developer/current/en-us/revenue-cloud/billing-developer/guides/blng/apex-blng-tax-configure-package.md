---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c9c5a6c36f4075b2c951a4688c28e464776da2ee494e49e4ad3104fccb7efbe
title: Configure Tax Integrations in Salesforce Billing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-tax-configure-package.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-tax-configure-package.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1956dbe67f4aa869fa8c2bdeca2ea180708b80174268b118a780a9f21d279536
products:
  - Salesforce Billing
---

# Configure Tax Integrations in Salesforce Billing

Add custom settings and remote site settings for your tax engine in Salesforce Billing.

|Required Editions|
|-----------------|
|Available in: All Salesforce Billing Editions|

1.  Create a custom setting for the class that Salesforce Billing calls and sends to your tax package.


    1.  From Setup, in the Quick Find box, enter `Custom Settings`, and then select **Custom Settings**.

    2.  Select **Tax Config**.

    3.  Select **Manage**, and then select **New**.

    4.  Enter the name of your tax engine.

    5.  Enter the tax package class name that your tax engine will call for tax calculations. The class name should have the format `{prefix.classname}`.

2.  Create a custom setting for the tax engine that Salesforce Billing calls and sends to your tax package.


    1.  From Setup, in the Quick Find box, enter `Custom Settings`, and then select **Custom Settings**.

    2.  Select **Billing Config**.

    3.  Select **Manage**, and then select **New**.

    4.  Enter the name of your tax engine.

    5.  In the Category field, enter `Tax`.

    6.  In the String Value field, enter the name of your tax engine. This value must match the Tax Engine field on the tax integration record for the tax integration that you’re configuring. For example, if your tax integration has a value of Avalara Avatax, your String Value field must have the same value.

3.  Configure remote site settings.


    1.  From Setup, in the Quick Find box, enter `Remote Site Settings`, and then select **Remote Site Settings**.

    2.  Select **New Remote Site**.

    3.  Add the domain production URL for your tax engine.

    4.  If needed, create another remote site for your tax engine’s domain sandbox URL.


