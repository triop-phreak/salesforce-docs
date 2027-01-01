---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 770b35dfe2a103c178618d56ee43b0564eb671b39a6c174cae14d3d23bc96099
title: VersionInfo
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_versioninfo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_versioninfo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51402942ae23c5d832d6ba987cf8a22010aeb5a1762678e36c44a09c0680797b
description: The VersionInfo class fetches the version information of different components. You can only use it from the UI thread.
products:
  - Consumer Goods
release: "264"
---
# VersionInfo

The VersionInfo class fetches the version information of different components. You can only use it from the UI thread.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

This class contains these APIs.

- getVersionsAsync()
- getApplicationRuntimeVersion()
- getGeneratorVersion()
- getModelerClientVersion()
- getModelerWebServiceVersion()
- getPackageCreationDate()

You can view the version information in the About dialog, which you can open by tapping the **About** button in the offline mobile app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note The name of the deployment package (for example, DMP-000034) currently installed on a mobile device is shown in the Version Information section only within the About dialog of the CG Cloud offline mobile app.

## Update Content in the About Dialog

To update the latest content that you want to show in the About dialog, open the required Locale contract. For example, en. Update the text of desired label that’s available in the Framework section. To refresh the locale, run `sf modeler workspace refreshLocale`. Build and deploy the package.

- **[getVersionsAsync()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_getversionsasync.htm&release=264.0.0&type=5)**  
    Gets the version information of the software components.
- **[getModelerWebServiceVersion()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_getmodelerwebserviceversion.htm&release=264.0.0&type=5)**  
    Gets the web service version details of Consumer Goods Cloud Modeler.
- **[getPackageCreationDate()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_getpackagecreationdate.htm&release=264.0.0&type=5)**  
    Gets the package creation date.
- **[getApplicationRuntimeVersion()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_getapplicationruntimeversion.htm&release=264.0.0&type=5)**  
    Gets the application runtime version details. This matches the MUP installed on the used Modeler environment.
- **[getGeneratorVersion()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_getgeneratorversion.htm&release=264.0.0&type=5)**  
    Gets the version details of Code Generator that is used to build the run-time artifacts.
- **[getModelerClientVersion()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_getmodelerclientversion.htm&release=264.0.0&type=5)**  
    Gets the client version details of Consumer Goods Cloud Modeler.
- **[isAutomatedTest()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_isautomatedtest.htm&release=264.0.0&type=5)**  
    The function returns a boolean. The function returns false if the attribute isn’t found or has an invalid value.