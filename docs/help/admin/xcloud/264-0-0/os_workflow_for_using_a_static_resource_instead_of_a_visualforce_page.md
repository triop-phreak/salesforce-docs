---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c32a5735e34c0dfe368b5f41799c9c4cac5fa65c0c866677ec805ee3f99096c
title: Workflow for Using a Static Resource Instead of a Visualforce Page (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_workflow_for_using_a_static_resource_instead_of_a_visualforce_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_using_a_static_resource_instead_of_a_visualforce_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19121967e297d2858c92470132542655006bf1b3e70e4d1f7b9f1dd58bd922d0
description: For the managed package runtime, the code that a Vlocity Web Tracking Configuration uses to communicate with a third-party analytics vendor can reside in either a Visualforce page or a static resource. If you use the Safari browser, your Vlocity Web Tracking Configuration must reference a static resource.
products:
  - Omnistudio
release: "264"
---
# Workflow for Using a Static Resource Instead of a Visualforce Page (Managed Package)

For the managed package runtime, the code that a Vlocity Web Tracking Configuration uses to communicate with a third-party analytics vendor can reside in either a Visualforce page or a static resource. If you use the Safari browser, your Vlocity Web Tracking Configuration must reference a static resource.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

This limitation of Safari browsers is due to a Salesforce issue. Use of a static resource is a workaround.

The default Visualforce page for Vlocity OmniAnalytics is named VlocityTrackingManager. The default static resource for Vlocity OmniAnalytics is named omnianalytics and contains the file trackingmanager.html.

The beginning and end of the VlocityTrackingManager Visualforce page looks like this:

```
<apex:page sidebar="false" showHeader="false" standardStylesheets="false" showQuickActionVfHeader="false" showChat="false">
    <script>
    ...
    </script>
</apex:page>
```

The beginning and end of the trackingmanager.html file looks like this:

```
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <script>
    ...
    </script>
</head>
<body>
</body>
</html>
```

The `<script>` elements of both are the same.

To use a static resource instead of a Visualforce page:

1. [Download the Default Static Resource and Edit It (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_download_the_default_static_resource_and_edit_it.htm&release=264.0.0&type=5 "For the managed package runtime, the default static resource is a template you can use to create a third-party tracking manager.").
2. [Create a New Static Resource (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_new_static_resource.htm&release=264.0.0&type=5 "For the managed package runtime, after you have downloaded and edited the default static resource, the next step is to bundle and upload the new static resource.").
3. [Reference a Static Resource in a Tracking Configuration (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_reference_a_static_resource_in_a_tracking_configuration.htm&release=264.0.0&type=5 "For the managed package runtime, after you create the static resource for a third-party analytics vendor, the next step is to reference it in a Web Tracking Configuration.").

- **[Download the Default Static Resource and Edit It (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_download_the_default_static_resource_and_edit_it.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the default static resource is a template you can use to create a third-party tracking manager.
- **[Create a New Static Resource (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_new_static_resource.htm&release=264.0.0&type=5)**  
    For the managed package runtime, after you have downloaded and edited the default static resource, the next step is to bundle and upload the new static resource.
- **[Reference a Static Resource in a Tracking Configuration (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_reference_a_static_resource_in_a_tracking_configuration.htm&release=264.0.0&type=5)**  
    For the managed package runtime, after you create the static resource for a third-party analytics vendor, the next step is to reference it in a Web Tracking Configuration.