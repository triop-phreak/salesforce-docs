---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ebd4d8edd073ecd3bf2e51762e8bc4249ef69dff42c23550ec2f8235d793009
title: Customize the Information in the Services Page of the Customer Self-Service Portal (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_customize_the_information_in_the_services_page_of_the_customer_self_service_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_customize_the_information_in_the_services_page_of_the_customer_self_service_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa6003d08c23fb1e6c6fe263db18420c18c7a60deb6704cc991881c7df314551
description: The Services page shows a list of all the services associated with an account, with information about each service. For product bundles, details about the child products are also shown.
products:
  - Communications
release: "264"
---
# Customize the Information in the Services Page of the Customer Self-Service Portal (Managed Package)

The Services page shows a list of all the services associated with an account, with information about each service. For product bundles, details about the child products are also shown.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

- By default, the Services section lists five services, and the Load more option allows you to show more services. To customize the number of services shown, modify sfi\_SelfServiceAssetViewerParentCard.
- By default, five levels of hierarchy are shown. To customize the number of levels of hierarchy, modify the CPQ setting DefaultHierarchy.

The Services page also includes a Search option, which searches the item name field by default.

- To customize the field on which the Search function operates, modify sfi\_SelfServiceAssetViewerParentCard. Modify the value of the action parameter searchBy in the event customsearch:click\_search.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note

By default, the Advanced Search option is disabled, by adding Hide CSS in the Custom CSS option of the FlexCard sfi\_SelfServiceAssetViewerParentCard. You can remove Hide CSS to enable it.

You can also customize the information shown on each service card:

- To customize the information shown on each parent service card, modify sfi\_SelfServiceAssetViewerLineItems.
- To customize the information shown on each child service card, modify sfi\_SelfServiceAssetViwerChildLineItems.
- To customize the actions shown in the Manage menu on each parent service card, modify sfi\_SelfServiceAssetViewerLineItems.
- To customize the actions shown in the Manage menu on each child service card, modify sfi\_SelfServiceAssetViwerChildLineItems.