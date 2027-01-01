---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba99bb8640ff699b5548715fdd1bb94d382d31ec86f6ebffd20f69e8f197ca3b
title: Customize the Information in the Homepage of the Customer Self-Service Portal (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_customize_the_information_in_the_homepage_of_the_customer_self_serviceportal_70135.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_information_in_the_homepage_of_the_customer_self_serviceportal_70135.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8b2ffb87b8f1a9b05ef294e3e6003d38c729e7bd50193b731fa1050dbff7e4a
description: "The Overview section lists the services associated with the account. By default, this section shows four services. Services that were created most recently are shown. Each service is shown on a separate card, which displays some information about the service:"
products:
  - Communications
release: "264"
---
# Customize the Information in the Homepage of the Customer Self-Service Portal (Managed Package)

The Overview section lists the services associated with the account. By default, this section shows four services. Services that were created most recently are shown. Each service is shown on a separate card, which displays some information about the service:

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

- The service name, by fetching the value of the Name field in the Asset object.
- Whether the service is suspended (appears only when the service is suspended). A service is identified as suspended if the corresponding asset has an entry in the AccountHold\_\_c object with a start date and no end date.
- The item name (a nickname for the service, which can be edited by subscribers themselves on the Service Details page).
- The usage details if applicable to the service. Currently, they appear for prepaid and postpaid mobile services.
- The term details - determined by the CreatedDate field value in the Asset object and the Contract Term attribute value.
- The service identifier (if applicable).
- How long ago the service was purchased. For example, purchased 7 days ago. This information is determined by the CreatedDate field value in the Asset object.
- The service description.
- The salient features. The salient features are determined by fetching the values of the following fields from the Product object.
    
    - Main Feature Quantity
    - Main Feature Term in Days
    - Main Feature Unit of Measure

You can customize the number of services shown, the filtering criteria for services shown, the order that the services are shown in, and the service details shown.

- For customizing the number of services shown, modify the FlexCard sfi\_SelfServiceOverviewWrapper.
- For changing the filtering criteria or sequence of the services shown, modify the Integration Procedure sfi\_SelfServiceGetServicesByInteractionId.
- For customizing the details shown for each service, modify the FlexCard sfi\_SelfServiceWrapperServiceDetailsPage.