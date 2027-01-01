---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c952a6085d2413aa66cafaa9ea94674db056bd0f70b0675597d502f7e7d61cb0
title: Integrate Stripe with Advertising Sales Management Self-Care
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_selfcare_integrate_stripe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_selfcare_integrate_stripe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d589de96573689c5cbb44e5ca02ca867b4653cc610d39527f86011848ef4ae01
description: Manage payments from your customers using the Stripe payment gateway with Advertising Sales Management Self-Care.
products:
  - Media
release: "264"
---
# Integrate Stripe with Advertising Sales Management Self-Care

Manage payments from your customers using the Stripe payment gateway with Advertising Sales Management Self-Care.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features | MediaCloudPlus Runtime |

To integrate Stripe payments, follow these instructions:

## Update OmniScripts for Stripe Payments Integration

Update the ASMSL/UserRegistration OmniScript from your Advertising Sales Management org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. Using the App Launcher, to navigate to **OmniScripts**.
2. Click the latest version of the **ASMSL/UserRegistration** OmniScript.
3. Under **Add Payment Method**, select the **Payment Integration** component.
4. In the right pane, expand the section **CUSTOM LIGHTNING WEB COMPONENT PROPERTIES**.
5. Update the value of **srcurl** to https://<SiteURL>/vlocity\_cmt\_\_vplS360StripePaymentIntegration.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note
    
    If the namespace of your managed package is not "vlocity\_cmt", then replace "vlocity\_cmt" with the appropriate namespace.
6. Under the **AddPaymentMethodSuccess** step, select the **PaymentIntegrationSuccess** component.
7. In the right pane, expand the section **CUSTOM LIGHTNING WEB COMPONENT PROPERTIES**.
8. Update the value of **srcurl** to https://<SiteURL>/vlocity\_cmex\_\_vplS360StripePaymentIntegration.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note
    
    If the namespace in your managed package is not "vlocity\_cmt", then replace "vlocity\_cmt" with the appropriate namespace.

## Create Named Credentials for the Stripe Payment Gateway

Named credentials specify the URL of a callout endpoint and the authentication parameters. You must set up Stripe Payments as a named credential before you can use the payment gateway in Advertising Sales Management Self-Care.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. Go to **Setup**.
2. In Quick Find, enter Named, and click **Named Credentials**.
3. Expand the drop-dopwn menu and click **New Legacy**.
4. Enter a Label, Name, and URL for your Stripe Payment Gateway Named Credential.
5. Select **Named Principal** as the Identity Type, and **Password Authentication** as the Authentication Protocol. Enter the values for the Username and Password.
6. Click **Save**.

## Update the Stripe Key in Custom Metadata

Custom Metadata types enable you to use records to configure your app without worrying about migrating those records to other orgs. For Stripe to work in Advertising Sales Management Self-Care, update the Stripe key in the custom metadata.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. Go to **Setup**.
2. In Quick Find, enter **Custom** and click **Custom Metadata Types**.
3. Click **Manage Records** corresponding to the VPLExpress custom metadata type.
4. Click **Edit** next to **Stripe Public Key**.
5. Enter the value of your Stripe public key.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note If the Value field isn’t available, you can add it to the VPLExpress page layout.
    
    (**Custom Metadata Types** > **VPLExpress** > **VPLExpress Layout** > **Edit**)
6. Save your changes.

## Add CSP Trusted Sites for Stripe Payments

The Lightning Component framework uses a Content Security Policy to impose restrictions on content. You must add new trusted sites for Stripe to work with Advertising Sales Management Self-Care.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. Go to **Setup**.
2. In the Quick Find box, enter Trusted, and click **Trusted URLs**.
3. Click **New Trusted URL**, and create a trusted site for these URLs:
    
    - https://\*.stripe.com
    - https://\*.stripecdn.com
    - https://\*.stripe.network>
4. Under CSP Directives, select **connect-src (scripts)** and select **src (iframe content)**.