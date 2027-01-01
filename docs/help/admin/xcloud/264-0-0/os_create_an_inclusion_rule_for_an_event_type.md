---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdb9d0d080fe505efbc5dd39df9a11c02ce7817107aa1d2b6c479104c6a5251f
title: Create an Inclusion Rule for an Event Type (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_an_inclusion_rule_for_an_event_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_inclusion_rule_for_an_event_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff9504e3a06272d2b4b315a58f98c2e22bc4b0ac8fafdd06a43fc2fc1d92bdd2
description: For the managed package runtime, a Vlocity Web Tracking Event Type can have an Inclusion Rule, which specifies a true-or-false condition that determines whether an event is sent to a third-party analytics vendor such as Google Analytics.
products:
  - Omnistudio
release: "264"
---
# Create an Inclusion Rule for an Event Type (Managed Package)

For the managed package runtime, a Vlocity Web Tracking Event Type can have an **Inclusion Rule**, which specifies a true-or-false condition that determines whether an event is sent to a third-party analytics vendor such as Google Analytics.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

If the **Inclusion Rule** text area is blank, all events of the specified type are tracked.

1. Go to the Vlocity Web Tracking Configuration record page.
2. Under Vlocity Web Tracking Event Types, click **New**, or select an existing Vlocity Web Tracking Event Type and click **Edit**.
3. In the **Inclusion Rule** text area, type a condition that evaluates to true or false.
    
    You can use the **Field Name**, **Math Operators**, and **Logical Operators** drop-down lists to construct the condition. You can also use Omniscript functions and merge fields.
    
    Here are some examples of possible inclusion rules:
    
    ```
    %StepSequence% > 1
    %LoadDuration% > 1000 || %StepWaitTime% > 2000
    CONTAINS(%DeviceName%, “Apple iPhone X”)
    ```
4. Click **Save**.
5. If you edited an existing Vlocity Web Tracking Event Type, close and reopen the browser to refresh the session storage. (Refreshing the browser is not sufficient.)