---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 969beec5709333f0cac664014cd1444d73de907689c4f92af0d80aa222c1bfad
title: Use the IDX Workbench Process Profiler (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_use_the_idx_workbench_process_profiler.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_use_the_idx_workbench_process_profiler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e300dc2079532d38b337e25cba5f0bde22c3611796b6e06e6f244c16c3d9dba
description: For the managed package runtime, the Process Profiler lets you view the Tracking Service data for an object in a source or target org.
products:
  - Omnistudio
release: "264"
---
# Use the IDX Workbench Process Profiler (Managed Package)

For the managed package runtime, the Process Profiler lets you view the Tracking Service data for an object in a source or target org.

Before you can view this data, you must enable the Tracking Service and run through your business flow to capture this tracking data. See

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

[Tracking Service in Omnistudio for Managed Packages (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_tracking_service.htm&release=264.0.0&type=5 "For the managed package runtime, the Tracking Service in Omnistudio for Managed Packages is an event-tracking service that captures details of actions that users perform. You can use the service to track any type of event. For example, you can track the time it takes to complete the steps in an Omniscript to identify process improvements.").

1. Click the List Panel icon (![The List Panel icon, which looks like three stacked horizontal lines.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/dxlistpanelicon.png)).
2. Click **Process Profiler**.
3. Select an orgfrom the dropdown list. Orgs configured in any project are listed, or you can configure a new environment.
    
    Performance data is downloaded immediately. For large orgs, downloading can take some time.
4. Select a component type from the dropdown list, either **Omniscript** or **Integration Procedure**. The list contains component types that have tracking data.
5. Select a component from the dropdown list. The list contains components that have tracking data.
6. (Optional) To filter the data by date, enter a start date and/or an end date.
7. (Optional) To limit the number of invocations to be averaged, type an integer in **Last N Executions**.
8. (Optional) To filter the data by component users, click the User list and select the desired user names.
9. (Optional) To go to a step in the org, right-click the step name, then click **Open in Browser**.
    
    For example, right-click an Omnistudio Data Mapper Extract Action to open the Data Mapper that the step calls.
10. If new performance data has been generated in the org, click **Refresh Data** to download it.
    
    For example, when you retrieve Omniscript data, the Process Profiler looks something like this:
    
    ![All the steps in the auto\_Quote OmniScript are listed from top to bottom, and the beginning and end times for each are horizontal bars in a graph of the entire OmniScript duration. Longer bars indicate steps that took longer to complete.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/idxprocprof.png)