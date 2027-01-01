---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 717bb10c49d54d7b7558c2b69064dcd6768f2a2e5bf87588a7918b8369c2250d
title: Customize the Customer Self-Service Portal for Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_customize_the_customer_self_service_portal__69754.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_customer_self_service_portal__69754.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06d9e12a29e3e8ce358cb9bf32ae9159f77672c1342af25bff72b72358ef3b1d
description: The customer self-service portal is designed to be highly flexible to make it easy for you to extend and customize each section. Here's a list of the FlexCards used in the customer self-service portal along with information about customizing various sections displayed in the customer self-service portal.
products:
  - Communications
release: "264"
---
# Customize the Customer Self-Service Portal for Multiplay Subscription Management (Managed Package)

The customer self-service portal is designed to be highly flexible to make it easy for you to extend and customize each section. Here's a list of the FlexCards used in the customer self-service portal along with information about customizing various sections displayed in the customer self-service portal.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

- **[Components Used by the Customer Self-Service Portal (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_components_used_by_the_customer_self_service_portal_69757.htm&release=264.0.0&type=5)**  
    The customer self-service portal is built with FlexCards that use Integration Procedures to fetch and display the required data. Review the FlexCards used in each section or page of the customer self-service portal. The table includes information about their data sources, required inputs, sample inputs, and the pages that the FlexCards are used in. These FlexCards are responsive in desktop, tablet, and mobile versions.
- **[Customize the Information in the Homepage of the Customer Self-Service Portal (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_information_in_the_homepage_of_the_customer_self_serviceportal_70135.htm&release=264.0.0&type=5)**  
    The Overview section lists the services associated with the account. By default, this section shows four services. Services that were created most recently are shown. Each service is shown on a separate card, which displays some information about the service:
- **[Customize the Information in the Services Page of the Customer Self-Service Portal (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_customize_the_information_in_the_services_page_of_the_customer_self_service_portal.htm&release=264.0.0&type=5)**  
    The Services page shows a list of all the services associated with an account, with information about each service. For product bundles, details about the child products are also shown.
- **[Customize the Information in the Service Details Page of the Customer Self-Service Portal (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_customize_the_information_in_the_service_details_page_of_the_customer_self_service_portal.htm&release=264.0.0&type=5)**  
    Details about each service are shown on a separate Service Details page (Asset Record page). This information is dynamically rendered based on the type of the service. It displays detailed information about the service:
- **[Configure Organization-Wide Email Addresses for Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_organization_wide_email_addresses_66951.htm&release=264.0.0&type=5)**  
    Define and manage organization-wide addresses. The organization-wide email address is used by Multiplay Subscription Management when sending emails to users. For example, the email that allows users to set their passwords uses the email address that you specify here as the From address.
- **[Set Up the Guided Selling Flow for a New Customer in Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_the_guided_selling_flow_for_a_new_customer_67001.htm&release=264.0.0&type=5)**  
    To set up the guided selling flow for a new customer, you must configure the Vlocity Action for the Interaction Launcher.
- **[Troubleshoot the Customer Self Service Portal Login Issue (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_troubleshoot_the_customer_self_service_portal_home_page_issue_67016.htm&release=264.0.0&type=5)**  
    If the home page redirects you to the login page or reloads repeatedly, then perform the following steps:
- **[Reset a User's Password Using the Developer Console (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_reset_a_user_s_password_using_the_developer_console_66904.htm&release=264.0.0&type=5)**  
    If you provide a dummy email ID while adding an agent user, then you won't be able to validate that user using the link sent to the user's email ID. In such cases, you can reset a user's password by using the Developer Console.