---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e273b0dcbd94d10a54aac97b7c69b0962d9b9b3390f47078d76278e0b3f4f0ab
title: Integration Procedures for Enterprise Sales Management (Managed Services)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_integration_procedures_for_enterprise_salesmanagement_65388.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_integration_procedures_for_enterprise_salesmanagement_65388.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c60cc5a29031fe99b4157f6d6447550d91c4bdf836ac843eafa53006bbd96b04
description: Every Enterprise Sales Management org includes a number of Integration Procedures that are used by Enterprise Sales Management.
products:
  - Communications
release: "264"
---
# Integration Procedures for Enterprise Sales Management (Managed Services)

Every Enterprise Sales Management org includes a number of Integration Procedures that are used by Enterprise Sales Management.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

For more information about the Integration Procedures, download [this PDF](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EnterpriseSalesManagementIntegrationProcedures.pdf).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note Some components have been renamed to align with the naming conventions of OmniStudio Standard Runtime, to provide support for it. For more information, download [this PDF.](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/ESM_Renamed_Components_to_Support_OmniStudio_Standard_Runtime.pdf)

Note that for the ESM\_checkServiceQualification and ESM\_checkAddressValidation IPs, you must add the base URL of your TMF API endpoint to remote site settings, as follows:

1. In your Enterprise Sales Management org, go to Settings and click Setup.
2. In Quick Find, enter and click Remote Site Settings.
3. Click New Remote Site.
4. Enter the Remote Site Name.
5. Enter the URL in the Remote Site URL. For example:
    
    ```
    http://demo8317683.mockable.io/
    ```
6. Select the Active checkbox.
7. Click Save.