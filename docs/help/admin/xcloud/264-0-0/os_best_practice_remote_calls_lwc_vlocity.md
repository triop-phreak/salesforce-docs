---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd027e956c900885db40541897fd2483607b027907811596b4ef5b93def0e97b
title: Best Practice for Making Remote Calls (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_best_practice_remote_calls_lwc_vlocity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_best_practice_remote_calls_lwc_vlocity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20ee6bf37961caba160bf736eae7914fd3f4574d26c2281f227f02dce0ee20c2
description: For the managed package runtime, when making remote calls, start the flow with the executeAction method. Do not start the flow with the invokeAction method. To standardize the action flow and use the built-in logic of the action framework, Vlocity recommends that all action flows begin with executeAction.
products:
  - Omnistudio
release: "264"
---
# Best Practice for Making Remote Calls (Managed Package)

For the managed package runtime, when making remote calls, start the flow with the `executeAction` method. Do not start the flow with the `invokeAction` method. To standardize the action flow and use the built-in logic of the action framework, Vlocity recommends that all action flows begin with `executeAction`.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The `invokeAction` method's purpose is to make the remote call with request parameters processed by the `preProcess` method.  The `preProcess` method, by default, supports queueable and chainable process flows. The `postProcess` method standardizes the response in a predictable format.