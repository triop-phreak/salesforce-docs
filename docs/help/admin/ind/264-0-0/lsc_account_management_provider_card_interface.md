---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a70ad0f1fe617cba4fb692dcff1ed9d67069eac3a8b6720920d0bdd54164db96
title: Provider Cards for Life Sciences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_management_provider_card_interface.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_provider_card_interface.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd9fcf4ced1071b24b7da4510f83a0f742b5641cc1807285b4923085a2467b99
description: Provider Cards in Life Sciences Cloud consolidates an account’s information that’s scattered across various objects and fields, such as the provider’s locations and specialties and the user’s scheduled visits, and displays it all in a one place on the mobile. You can choose which records to show in the card. To create provider cards, you can use the predefined template or create them from scratch.
products:
  - Life Sciences
release: "264"
---
# Provider Cards for Life Sciences

Provider Cards in Life Sciences Cloud consolidates an account’s information that’s scattered across various objects and fields, such as the provider’s locations and specialties and the user’s scheduled visits, and displays it all in a one place on the mobile. You can choose which records to show in the card. To create provider cards, you can use the predefined template or create them from scratch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Provider Cards are displayed only in the mobile interface.

To enable users to access Provider Cards in offline mode in the mobile app, [create object metadata cache configurations](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.") of type Data for these objects.

- Account
- Healthcare Provider
- Contact Point Address
- Business License
- Contact Point Best Contact Time
- Provider Account Territory Information
- Healthcare Provider Specialty

If you add objects to your card, create object metadata cache configurations for the addition objects.

- **[ARC Components for Provider Card](https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_provider_cards_arc_enhancements.htm&release=264.0.0&type=5)**  
    Provider Cards help you get a head start on configuring cards by providing a provider-specific template and a builder where you can choose how you want to render the card interface at run-time.
- **[Nodes and in Retrieval Limits in Provider Cards](https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_provider_card_nodes_retrieval_limits.htm&release=264.0.0&type=5)**  
    Find out about how nodes and retrieval limits are used in the card interface.
- **[Configure a Provider Card](https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_provider_card_configure_customize_interface.htm&release=264.0.0&type=5)**  
    To capture the record details that you want to show in the provider card, define the relationships between the account-related objects in an actionable relationship center (ARC) graph. Get started by using the Provider Card template, which includes a customizable graph with nodes related to commonly used objects. You can also create a graph from scratch.
- **[Add a Provider Card to a Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_provider_card_record_page.htm&release=264.0.0&type=5)**  
    Help users access the provider card on the account tab in the iPad.
- **[Customizing a Provider Card](https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_provider_card_customization.htm&release=264.0.0&type=5)**  
    Explore the different ways in which you can showcase your account’s information by configuring pills, repeaters, or a combination of both. Configure pills to display information only when it’s available. Also, customize the information displayed within a repeater by configuring pills or text blocks. Choose to display the card’s sections, elements, and items by configuring the visibility criteria for each component. Make sure your users always have the relevant information at hand by configuring the visibility conditions to dynamically display data from preferred sources or alternate sources if the preferred source isn’t populated.

#### See Also

- [Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.")