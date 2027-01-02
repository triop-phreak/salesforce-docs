---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fd37ac7d2d3a7aa14e49d9fca12c44d63b7dbdb38bca6fb625c6a907ecbb2c6
title: Configure a Payment Gateway in Salesforce Billing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-setup-gateways.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-setup-gateways.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99657a0a969387c2626bf19ae485502188471966e1f568b089da9a8c08a61039
products:
  - Salesforce Billing
---

# Configure a Payment Gateway in Salesforce Billing

Configure Salesforce Billing to send data to your chosen payment gateway.

|Required Editions|
|-----------------|
|Available in: Salesforce Billing 7.0 and later|

1.  Set up remote site settings.


    1.  From Setup, enter `Remote Site Settings`, and then select **Remote Site Settings**.

    2.  Click **New Remote Site**.

    3.  Add the domain production URL and domain sandbox URL for your gateway.

        We provide a list of URLs for our default-supported gateways, but you can add others based on your custom gateway's requirements.

        |Gateway|Production URL|Sandbox URL|
        |-------|--------------|-----------|
        |Authorize.net|https://api.authorize.net|https://apitest.authorize.net|
        |CyberSource|https://ics2wsa.ic3.com|https://icswstesta.ic3.com|
        |Payeezy|https://api.payeezy.com|https://api-cert.payeezy.com|

2.  Set up custom settings.


    1.  From Setup, enter `Custom Settings`, and then select **Custom Settings**.

    2.  Click **Payment Gateway Config**, then click **Manage**.

    3.  Click **New**.

    4.  Enter a name for your payment gateway.

        Match this value to the name on your payment gateway record's Gateway Type field.

    5.  Enter your gateway class name.

        This value takes the form of `PackagePrefix.APIClassName`. We provide a list of class names for our default gateways, but you can add others based on your custom gateway's requirements.

        |Name|Gateway Class Name|
        |----|------------------|
        |AuthorizeDotNet|AuthorizeDotNetAPI|
        |CyberSource|CyberSourceAPI|
        |Payeezy|PayeezyAPI|

3.  Save your changes.


