---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dc04a3b884d847ce122911c3cebfbf5bc3cb6cb71c5a82a4af2613edde9a0af
title: Create the Visualforce Component for a Customer Story (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_the_visualforce_component_for_a_customer_story.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_visualforce_component_for_a_customer_story.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05c8da01b42b3aca6c7492a78497e19b552cf992328de0542b1412959b9914e1
description: For the managed package runtime, create the Visualforce component for a new Customer Story you want to add to a new page layout. For example, create the Visualforce component for a new Customer Story for the Opportunity object.
products:
  - Omnistudio
release: "264"
---
# Create the Visualforce Component for a Customer Story (Managed Package)

For the managed package runtime, create the Visualforce component for a new Customer Story you want to add to a new page layout. For example, create the Visualforce component for a new Customer Story for the Opportunity object.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

**Before You Begin**

Configure the objects displayed in a Customer Story. See [Configure the Objects Displayed in a Customer Story (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_the_objects_displayed_in_a_customer_story.htm&release=264.0.0&type=5 "For the managed package runtime, configure Story Object Configuration when adding a Customer Story to a new page layout. For example, create new object configurations for the Opportunity object.").

1. Go to Setup > Custom Code > Visualforce Pages.
2. Click New.
3. Enter a Label, such as OpportunityStoriesV2.
4. Copy and paste the following Apex code into the Visualforce markup section:
    
    ```
    <apex:page standardController="ObjectAPIName" showHeader="false" sidebar="false" > <apex:stylesheet value="{!URLFOR($Resource.NS__bootstrap, '/bootstrap-3.2.0- dist/css/sfboot.min.css')}"/> <NS:story-slds/></c:story-slds> </apex:page>
    ```
5. Replace ObjectAPIName with the API name of the object to which you want to add attributes. Replace NS with the namespace prefix of the installed package, located in **Setup > Installed Packages**.
6. Click **Save**.

What’s next: Add your new Visualforce component to a page layout.